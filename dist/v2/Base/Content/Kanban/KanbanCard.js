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
        if (options.cardType === undefined) {
            options.cardType = Card_1.CardType.secondary;
        }
        // Each kanban card is a column in the board's horizontal flex row —
        // share the available width equally, with a sensible minimum.
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = options.class.concat(['flex-fill']);
        super(options);
        this._element.css('min-width', '280px');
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
