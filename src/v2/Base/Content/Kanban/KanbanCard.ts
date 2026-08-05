import {Card, CardBodyType, CardLine, CardOptions, CardType} from '../Card/Card';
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

        if (options.cardType === undefined) {
            options.cardType = CardType.secondary;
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
