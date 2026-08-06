import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * A card tool action (AdminLTE `data-lte-toggle`).
 */
export declare enum CardToolAction {
    collapse = "card-collapse",
    maximize = "card-maximize",
    remove = "card-remove"
}
/**
 * CardToolButton options
 */
export type CardToolButtonOptions = WidgetOptions & {
    /**
     * The card tool action.
     * @member {CardToolAction}
     */
    action: CardToolAction;
    /**
     * Button title (tooltip).
     * @member {string}
     */
    title?: string;
};
/**
 * CardToolButton — a `.btn.btn-tool` that toggles a card's collapse / maximize /
 * remove behaviour via AdminLTE 4's `data-lte-toggle` document delegation.
 * Append it into a {@link Card}'s tools (`getToolsElement()`), or use
 * `Card.addToolButton()`.
 */
export declare class CardToolButton extends Widget {
    /**
     * Constructor
     * @param {CardToolButtonOptions} opt
     */
    constructor(opt: CardToolButtonOptions);
    /**
     * Build the icon markup for an action (AdminLTE toggles `data-lte-icon`).
     * @param {CardToolAction} action
     * @protected
     * @returns {string}
     */
    protected static _iconsFor(action: CardToolAction): string;
}
