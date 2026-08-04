"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KanbanEntryCard = void 0;
const Card_1 = require("../Card/Card");
/**
 * KanbanEntryCard object
 */
class KanbanEntryCard extends Card_1.Card {
    /**
     * Constructor
     * @param {KanbanEntryCardOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.bodyType = Card_1.CardBodyType.none;
        options.cardLine = Card_1.CardLine.outline;
        if (options.cardType === undefined) {
            options.cardType = Card_1.CardType.secondary;
        }
        super(options);
    }
}
exports.KanbanEntryCard = KanbanEntryCard;
