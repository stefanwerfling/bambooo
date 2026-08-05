import {CardType} from '../Card/Card';
import {Widget, WidgetOptions} from '../../Widget';
import {KanbanCard} from './KanbanCard';

/**
 * KanbanBoard options
 */
export type KanbanBoardOptions = WidgetOptions & {
    heightPercent?: number;

    /**
     * kanban cards created on the board (entries nested per card)
     * @member {{title: string|JQuery; cardType?: CardType; entries?: {title: string|JQuery; cardType?: CardType}[]}[]}
     */
    cards?: {title: string|JQuery; cardType?: CardType; entries?: {title: string|JQuery; cardType?: CardType}[]}[];
};

/**
 * Kanban Board
 */
export class KanbanBoard extends Widget {

    /**
     * Container
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _container: JQuery<HTMLDivElement>;

    /**
     * Constructor
     * @param {KanbanBoardOptions} opt
     */
    public constructor(opt?: KanbanBoardOptions) {
        let options: KanbanBoardOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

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
        this._container = jQuery<HTMLDivElement>(`<div class="container-fluid h-${heightPercent}" />`).appendTo(this._element);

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
    public createKanbanCard(title: string|JQuery, cardType: CardType = CardType.secondary): KanbanCard {
        const card = new KanbanCard({
            cardType: cardType,
            title: title
        });

        card.appendTo(this._container);
        this._children.push(card);

        return card;
    }

}
