"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectionCardWidget = void 0;
const Card_1 = require("../../Content/Card/Card");
const CollectionWidget_1 = require("./CollectionWidget");
/**
 * Collection card widget
 * @template T entry widget
 */
class CollectionCardWidget extends CollectionWidget_1.CollectionWidget {
    /**
     * Constructor
     * @param {CollectionCardWidgetOptions<T>} opts
     */
    constructor(opts) {
        super({
            target: opts.target,
            editable: opts.editable,
            createContainer: () => {
                return new Card_1.Card({
                    bodyType: opts.bodyType,
                    cardType: opts.cardType,
                    cardLine: opts.cardLine
                });
            },
            bindAddButton: (card) => {
                return card.getToolsElement();
            },
            entryClass: opts.entryClass,
            onUpdate: opts.onUpdate
        });
    }
    /**
     * Entries live in the card body.
     * @returns {JQuery}
     */
    getContentElement() {
        return this._element.getBodyElement();
    }
}
exports.CollectionCardWidget = CollectionCardWidget;
