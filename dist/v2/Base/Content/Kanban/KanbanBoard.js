"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KanbanBoard = void 0;
const Card_1 = require("../Card/Card");
const Widget_1 = require("../../Widget");
const KanbanCard_1 = require("./KanbanCard");
/**
 * Kanban Board
 */
class KanbanBoard extends Widget_1.Widget {
    /**
     * Container
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _container;
    /**
     * Constructor
     * @param {KanbanBoardOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['content-wrapper', 'kanban'].concat(options.class);
        super(options);
        this._element.css({
            height: '100%'
        });
        const heightPercent = options.heightPercent ?? 100;
        // Lay the kanban cards out as horizontal columns. AdminLTE 3 shipped
        // the `.kanban` layout CSS; AdminLTE 4 dropped it, so the board styles
        // itself via Bootstrap 5 flex utilities instead.
        this._container = jQuery(`<div class="container-fluid h-${heightPercent} d-flex flex-row align-items-start gap-3 overflow-auto" />`).appendTo(this._element);
        if (options.cards !== undefined) {
            for (const card of options.cards) {
                const kanbanCard = this.createKanbanCard(card.title, card.cardType);
                if (card.entries !== undefined) {
                    for (const entry of card.entries) {
                        kanbanCard.createEntry(entry.title, entry.cardType);
                    }
                }
            }
        }
    }
    /**
     * Create a Kanban card
     * @param {string|JQuery} title
     * @param {CardType} cardType
     * @returns {KanbanCard}
     */
    createKanbanCard(title, cardType = Card_1.CardType.secondary) {
        const card = new KanbanCard_1.KanbanCard({
            cardType: cardType,
            title: title
        });
        card.appendTo(this._container);
        this._children.push(card);
        return card;
    }
}
exports.KanbanBoard = KanbanBoard;
