"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KanbanCard = void 0;
const Card_1 = require("../Card/Card");
const KanbanEntryCard_1 = require("./KanbanEntryCard");
/**
 * KanbanCard object
 */
class KanbanCard extends Card_1.Card {
    /**
     * Constructor
     * @param {KanbanCardOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.bodyType = Card_1.CardBodyType.none;
        options.cardLine = Card_1.CardLine.none;
        options.cardShape = Card_1.CardShape.row;
        if (options.cardType === undefined) {
            options.cardType = Card_1.CardType.secondary;
        }
        super(options);
        if (options.entries !== undefined) {
            for (const entry of options.entries) {
                this.createEntry(entry.title, entry.cardType);
            }
        }
    }
    /**
     * Create an entry
     * @param {string|JQuery} title
     * @param {CardType} cardType
     * @returns {KanbanEntryCard}
     */
    createEntry(title, cardType = Card_1.CardType.secondary) {
        const entry = new KanbanEntryCard_1.KanbanEntryCard({
            cardType: cardType,
            title: title
        });
        entry.appendTo(this.getBodyElement());
        this._children.push(entry);
        return entry;
    }
}
exports.KanbanCard = KanbanCard;
