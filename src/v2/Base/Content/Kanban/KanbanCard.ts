import {Card, CardBodyType, CardLine, CardOptions, CardShape, CardType} from '../Card/Card';
import {KanbanEntryCard} from './KanbanEntryCard';

/**
 * KanbanCard options
 */
export type KanbanCardOptions = CardOptions & {

    /**
     * entries created inside the kanban card
     * @member {{title: string|JQuery; cardType?: CardType}[]}
     */
    entries?: {title: string|JQuery; cardType?: CardType}[];
};

/**
 * KanbanCard object
 */
export class KanbanCard extends Card {

    /**
     * Constructor
     * @param {KanbanCardOptions} opt
     */
    public constructor(opt?: KanbanCardOptions) {
        let options: KanbanCardOptions = {};

        if (opt) {
            options = opt;
        }

        options.bodyType = CardBodyType.none;
        options.cardLine = CardLine.none;
        options.cardShape = CardShape.row;

        if (options.cardType === undefined) {
            options.cardType = CardType.secondary;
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
    public createEntry(title: string|JQuery, cardType: CardType = CardType.secondary): KanbanEntryCard {
        const entry = new KanbanEntryCard({
            cardType: cardType,
            title: title
        });

        entry.appendTo(this.getBodyElement());
        this._children.push(entry);

        return entry;
    }

}
