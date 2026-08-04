import {Card, CardBodyType, CardLine, CardOptions, CardType} from '../Card/Card';

/**
 * KanbanEntryCard options
 */
export type KanbanEntryCardOptions = CardOptions;

/**
 * KanbanEntryCard object
 */
export class KanbanEntryCard extends Card {

    /**
     * Constructor
     * @param {KanbanEntryCardOptions} opt
     */
    public constructor(opt?: KanbanEntryCardOptions) {
        let options: KanbanEntryCardOptions = {};

        if (opt) {
            options = opt;
        }

        options.bodyType = CardBodyType.none;
        options.cardLine = CardLine.outline;

        if (options.cardType === undefined) {
            options.cardType = CardType.secondary;
        }

        super(options);
    }

}
