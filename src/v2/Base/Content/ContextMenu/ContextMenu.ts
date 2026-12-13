import {Widget, WidgetOptions} from '../../Widget.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * A single context-menu entry. A divider ignores the other fields.
 */
export type ContextMenuItem = {

    /**
     * Item label.
     * @member {string}
     */
    label?: string;

    /**
     * Font Awesome icon classes.
     * @member {string}
     */
    icon?: string;

    /**
     * Click handler.
     * @member {() => void}
     */
    onClick?: () => void;

    /**
     * Render a divider instead of an item.
     * @member {boolean}
     */
    divider?: boolean;

    /**
     * Render the item disabled (not clickable, skipped by keyboard nav).
     * @member {boolean}
     */
    disabled?: boolean;
};

/**
 * ContextMenu options
 */
export type ContextMenuOptions = WidgetOptions & {

    /**
     * Entries added to the menu.
     * @member {ContextMenuItem[]}
     */
    items?: ContextMenuItem[];

    /**
     * Element whose right-click (contextmenu) opens this menu.
     * @member {JQuery}
     */
    target?: JQuery;
};

/**
 * ContextMenu — a floating, keyboard-navigable dropdown menu.
 *
 * Rendered as a fixed-position `.dropdown-menu` appended to `<body>`. Opens at a
 * point ({@link showAt}) or on an element's right-click ({@link bindToElement}),
 * repositions to stay inside the viewport, closes on outside click / Escape, and
 * supports Up/Down/Enter keyboard navigation. Domain-free. Generalized from
 * kavula's ContextMenu.
 */
export class ContextMenu extends Widget {

    /**
     * item elements (excludes dividers)
     * @protected
     * @member {JQuery[]}
     */
    protected _items: JQuery[] = [];

    /**
     * keyboard-focused item index
     * @protected
     * @member {number}
     */
    protected _activeIndex: number = -1;

    /**
     * per-instance event namespace for document handlers
     * @protected
     * @member {string}
     */
    protected _ns: string;

    /**
     * Constructor
     * @param {ContextMenuOptions} opt
     */
    public constructor(opt?: ContextMenuOptions) {
        let options: ContextMenuOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="dropdown-menu" style="position:fixed; display:none; z-index:9999;"/>');

        super(options);

        this._element.appendTo(jQuery('body'));
        this._ns = `.contextmenu${this._uniqId()}`;

        this._bindKeyboard();

        if (options.items !== undefined) {
            for (const item of options.items) {
                this.addItem(item);
            }
        }

        if (options.target !== undefined) {
            this.bindToElement(options.target);
        }
    }

    /**
     * Open the menu on an element's right-click.
     * @param {JQuery} target
     */
    public bindToElement(target: JQuery): void {
        target.on(`contextmenu${this._ns}`, (event): void => {
            const mouseEvent = event as JQuery.ContextMenuEvent;
            mouseEvent.preventDefault();
            mouseEvent.stopPropagation();
            this.showAt(mouseEvent.clientX, mouseEvent.clientY);
        });
    }

    /**
     * Add an entry. Chainable.
     * @param {ContextMenuItem} item
     * @returns {this}
     */
    public addItem(item: ContextMenuItem): this {
        if (item.divider) {
            this._element.append('<div class="dropdown-divider"></div>');
            return this;
        }

        const el = jQuery('<a href="#" class="dropdown-item d-flex align-items-center"></a>');

        if (item.icon) {
            el.append(`<i class="${UtilHtml.escape(item.icon)} me-2"></i>`);
        }

        el.append(`<span>${UtilHtml.escape(item.label)}</span>`);

        if (item.disabled) {
            el.addClass('disabled');
        } else {
            el.on('click', (event): void => {
                event.preventDefault();
                this.hide();
                item.onClick?.();
            });
        }

        this._element.append(el);
        this._items.push(el);

        return this;
    }

    /**
     * Remove all entries. Chainable.
     * @returns {this}
     */
    public clear(): this {
        this._element.empty();
        this._items = [];
        this._activeIndex = -1;
        return this;
    }

    /**
     * Show the menu at a viewport coordinate.
     * @param {number} x
     * @param {number} y
     */
    public showAt(x: number, y: number): void {
        this._element.css({
            left: x,
            top: y
        });

        super.show();
        this._element.addClass('show');

        this._adjustToViewport();
        this._resetFocus();

        setTimeout((): void => {
            this._bindOneTimeHide();
        }, 1);
    }

    /**
     * Hide the menu.
     */
    public override hide(): void {
        super.hide();
        this._element.removeClass('show');
        this._activeIndex = -1;
    }

    /**
     * Remove the menu and all its handlers.
     */
    public destroy(): void {
        this._items = [];
        this._activeIndex = -1;

        jQuery(document).off(this._ns);
        this._element.off();
        this._element.remove();
    }

    /**
     * Bind the keyboard navigation handlers.
     * @protected
     */
    protected _bindKeyboard(): void {
        jQuery(document).on(`keydown${this._ns}`, (event): void => {
            if (!this._element.hasClass('show')) {
                return;
            }

            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    this._focusNext();
                    break;

                case 'ArrowUp':
                    event.preventDefault();
                    this._focusPrev();
                    break;

                case 'Enter':
                    event.preventDefault();
                    this._triggerActive();
                    break;

                case 'Escape':
                    this.hide();
                    break;
            }
        });
    }

    /**
     * Bind a one-shot outside-click hide (re-arms itself on inside clicks).
     * @protected
     */
    protected _bindOneTimeHide(): void {
        const el = this._element[0];

        jQuery(document).one(`click${this._ns}`, (event): void => {
            const target = event.target as Node|null;

            if (!target) {
                return;
            }

            if (el === target || el.contains(target)) {
                this._bindOneTimeHide();
                return;
            }

            this.hide();
        });
    }

    /**
     * Move keyboard focus to the next enabled item.
     * @protected
     */
    protected _focusNext(): void {
        if (this._items.length === 0) {
            return;
        }

        do {
            this._activeIndex = (this._activeIndex + 1) % this._items.length;
        } while (this._items[this._activeIndex].hasClass('disabled'));

        this._applyFocus();
    }

    /**
     * Move keyboard focus to the previous enabled item.
     * @protected
     */
    protected _focusPrev(): void {
        if (this._items.length === 0) {
            return;
        }

        do {
            this._activeIndex = (this._activeIndex - 1 + this._items.length) % this._items.length;
        } while (this._items[this._activeIndex].hasClass('disabled'));

        this._applyFocus();
    }

    /**
     * Reflect the active index on the item elements.
     * @protected
     */
    protected _applyFocus(): void {
        this._items.forEach((i): JQuery => i.removeClass('active'));

        if (this._activeIndex >= 0) {
            this._items[this._activeIndex].addClass('active');
        }
    }

    /**
     * Trigger the currently focused item.
     * @protected
     */
    protected _triggerActive(): void {
        if (this._activeIndex < 0) {
            return;
        }

        const el = this._items[this._activeIndex];

        if (!el.hasClass('disabled')) {
            el.trigger('click');
        }
    }

    /**
     * Reset focus to the first enabled item.
     * @protected
     */
    protected _resetFocus(): void {
        this._activeIndex = -1;
        this._focusNext();
    }

    /**
     * Nudge the menu back inside the viewport.
     * @protected
     */
    protected _adjustToViewport(): void {
        const el = this._element[0];
        const rect = el.getBoundingClientRect();

        let left = rect.left;
        let top = rect.top;

        const padding = 4;

        if (rect.right > window.innerWidth) {
            left -= (rect.right - window.innerWidth) + padding;
        }

        if (rect.bottom > window.innerHeight) {
            top -= (rect.bottom - window.innerHeight) + padding;
        }

        this._element.css({
            left: left,
            top: top
        });
    }

}
