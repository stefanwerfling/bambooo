import {Card, CardBodyType, CardLine, CardOptions, CardShape, CardType} from '../Card/Card';
import {KanbanEntryCard} from './KanbanEntryCard';

/**
 * KanbanCard options
 */
export type KanbanCardOptions = CardOptions;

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
