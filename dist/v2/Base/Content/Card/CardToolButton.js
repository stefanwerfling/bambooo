"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardToolButton = exports.CardToolAction = void 0;
const Widget_js_1 = require("../../Widget.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * A card tool action (AdminLTE `data-lte-toggle`).
 */
var CardToolAction;
(function (CardToolAction) {
    CardToolAction["collapse"] = "card-collapse";
    CardToolAction["maximize"] = "card-maximize";
    CardToolAction["remove"] = "card-remove";
})(CardToolAction || (exports.CardToolAction = CardToolAction = {}));
/**
 * CardToolButton — a `.btn.btn-tool` that toggles a card's collapse / maximize /
 * remove behaviour via AdminLTE 4's `data-lte-toggle` document delegation.
 * Append it into a {@link Card}'s tools (`getToolsElement()`), or use
 * `Card.addToolButton()`.
 */
class CardToolButton extends Widget_js_1.Widget {
    /**
     * Constructor
     * @param {CardToolButtonOptions} opt
     */
    constructor(opt) {
        const options = opt;
        const titleAttr = options.title !== undefined ? ` title="${UtilHtml_js_1.UtilHtml.escape(options.title)}"` : '';
        options.element = jQuery(`<button type="button" class="btn btn-tool"${titleAttr} data-lte-toggle="${options.action}"/>`);
        super(options);
        this._element.append(CardToolButton._iconsFor(options.action));
    }
    /**
     * Build the icon markup for an action (AdminLTE toggles `data-lte-icon`).
     * @param {CardToolAction} action
     * @protected
     * @returns {string}
     */
    static _iconsFor(action) {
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
exports.CardToolButton = CardToolButton;
