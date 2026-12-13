import {Widget, WidgetOptions} from '../../Widget.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * A card tool action (AdminLTE `data-lte-toggle`).
 */
export enum CardToolAction {
    collapse = 'card-collapse',
    maximize = 'card-maximize',
    remove = 'card-remove'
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
export class CardToolButton extends Widget {

    /**
     * Constructor
     * @param {CardToolButtonOptions} opt
     */
    public constructor(opt: CardToolButtonOptions) {
        const options: CardToolButtonOptions = opt;

        const titleAttr = options.title !== undefined ? ` title="${UtilHtml.escape(options.title)}"` : '';
        options.element = jQuery<HTMLButtonElement>(`<button type="button" class="btn btn-tool"${titleAttr} data-lte-toggle="${options.action}"/>`);

        super(options);

        this._element.append(CardToolButton._iconsFor(options.action));
    }

    /**
     * Build the icon markup for an action (AdminLTE toggles `data-lte-icon`).
     * @param {CardToolAction} action
     * @protected
     * @returns {string}
     */
    protected static _iconsFor(action: CardToolAction): string {
        switch (action) {
            case CardToolAction.collapse:
                return '<i data-lte-icon="expand" class="fas fa-plus"></i>' +
                    '<i data-lte-icon="collapse" class="fas fa-minus"></i>';

            case CardToolAction.maximize:
                return '<i data-lte-icon="maximize" class="fas fa-expand"></i>' +
                    '<i data-lte-icon="minimize" class="fas fa-compress"></i>';

            case CardToolAction.remove:
            default:
                return '<i class="fas fa-times"></i>';
        }
    }

}
