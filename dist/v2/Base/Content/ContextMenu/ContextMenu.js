"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContextMenu = void 0;
const Widget_js_1 = require("../../Widget.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * ContextMenu — a floating, keyboard-navigable dropdown menu.
 *
 * Rendered as a fixed-position `.dropdown-menu` appended to `<body>`. Opens at a
 * point ({@link showAt}) or on an element's right-click ({@link bindToElement}),
 * repositions to stay inside the viewport, closes on outside click / Escape, and
 * supports Up/Down/Enter keyboard navigation. Domain-free. Generalized from
 * kavula's ContextMenu.
 */
class ContextMenu extends Widget_js_1.Widget {
    /**
     * item elements (excludes dividers)
     * @protected
     * @member {JQuery[]}
     */
    _items = [];
    /**
     * keyboard-focused item index
     * @protected
     * @member {number}
     */
    _activeIndex = -1;
    /**
     * per-instance event namespace for document handlers
     * @protected
     * @member {string}
     */
    _ns;
    /**
     * Constructor
     * @param {ContextMenuOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="dropdown-menu" style="position:fixed; display:none; z-index:9999;"/>');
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
    bindToElement(target) {
        target.on(`contextmenu${this._ns}`, (event) => {
            const mouseEvent = event;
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
    addItem(item) {
        if (item.divider) {
            this._element.append('<div class="dropdown-divider"></div>');
            return this;
        }
        const el = jQuery('<a href="#" class="dropdown-item d-flex align-items-center"></a>');
        if (item.icon) {
            el.append(`<i class="${UtilHtml_js_1.UtilHtml.escape(item.icon)} me-2"></i>`);
        }
        el.append(`<span>${UtilHtml_js_1.UtilHtml.escape(item.label)}</span>`);
        if (item.disabled) {
            el.addClass('disabled');
        }
        else {
            el.on('click', (event) => {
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
    clear() {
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
    showAt(x, y) {
        this._element.css({
            left: x,
            top: y
        });
        super.show();
        this._element.addClass('show');
        this._adjustToViewport();
        this._resetFocus();
        setTimeout(() => {
            this._bindOneTimeHide();
        }, 1);
    }
    /**
     * Hide the menu.
     */
    hide() {
        super.hide();
        this._element.removeClass('show');
        this._activeIndex = -1;
    }
    /**
     * Remove the menu and all its handlers.
     */
    destroy() {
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
    _bindKeyboard() {
        jQuery(document).on(`keydown${this._ns}`, (event) => {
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
    _bindOneTimeHide() {
        const el = this._element[0];
        jQuery(document).one(`click${this._ns}`, (event) => {
            const target = event.target;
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
    _focusNext() {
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
    _focusPrev() {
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
    _applyFocus() {
        this._items.forEach((i) => i.removeClass('active'));
        if (this._activeIndex >= 0) {
            this._items[this._activeIndex].addClass('active');
        }
    }
    /**
     * Trigger the currently focused item.
     * @protected
     */
    _triggerActive() {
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
    _resetFocus() {
        this._activeIndex = -1;
        this._focusNext();
    }
    /**
     * Nudge the menu back inside the viewport.
     * @protected
     */
    _adjustToViewport() {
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
exports.ContextMenu = ContextMenu;
