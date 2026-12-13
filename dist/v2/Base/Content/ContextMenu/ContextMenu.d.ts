import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * A single context-menu entry. A divider ignores the other fields.
 */
export type ContextMenuItem = {
    /**
     * Item label (text, not HTML).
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
export declare class ContextMenu extends Widget {
    /**
     * item elements (excludes dividers)
     * @protected
     * @member {JQuery[]}
     */
    protected _items: JQuery[];
    /**
     * keyboard-focused item index
     * @protected
     * @member {number}
     */
    protected _activeIndex: number;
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
    constructor(opt?: ContextMenuOptions);
    /**
     * Open the menu on an element's right-click.
     * @param {JQuery} target
     */
    bindToElement(target: JQuery): void;
    /**
     * Add an entry. Chainable.
     * @param {ContextMenuItem} item
     * @returns {this}
     */
    addItem(item: ContextMenuItem): this;
    /**
     * Remove all entries. Chainable.
     * @returns {this}
     */
    clear(): this;
    /**
     * Show the menu at a viewport coordinate.
     * @param {number} x
     * @param {number} y
     */
    showAt(x: number, y: number): void;
    /**
     * Hide the menu.
     */
    hide(): void;
    /**
     * Remove the menu and all its handlers.
     */
    destroy(): void;
    /**
     * Bind the keyboard navigation handlers.
     * @protected
     */
    protected _bindKeyboard(): void;
    /**
     * Bind a one-shot outside-click hide (re-arms itself on inside clicks).
     * @protected
     */
    protected _bindOneTimeHide(): void;
    /**
     * Move keyboard focus to the next enabled item.
     * @protected
     */
    protected _focusNext(): void;
    /**
     * Move keyboard focus to the previous enabled item.
     * @protected
     */
    protected _focusPrev(): void;
    /**
     * Reflect the active index on the item elements.
     * @protected
     */
    protected _applyFocus(): void;
    /**
     * Trigger the currently focused item.
     * @protected
     */
    protected _triggerActive(): void;
    /**
     * Reset focus to the first enabled item.
     * @protected
     */
    protected _resetFocus(): void;
    /**
     * Nudge the menu back inside the viewport.
     * @protected
     */
    protected _adjustToViewport(): void;
}
