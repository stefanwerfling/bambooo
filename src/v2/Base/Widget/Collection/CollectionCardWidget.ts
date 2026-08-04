import {BClass} from '../../../../Core/BTypes.js';
import {Card, CardBodyType, CardLine, CardType} from '../../Content/Card/Card';
import {Component} from '../../Component';
import {ICollectionEntryWidget} from './CollectionEntryWidget';
import {CollectionWidget, CollectionWidgetOnUpdate} from './CollectionWidget';

/**
 * Collection card widget options
 */
export type CollectionCardWidgetOptions<T extends ICollectionEntryWidget> = {
    target?: Component|JQuery|string;
    editable: boolean;
    entryClass: BClass<T>;
    bodyType?: CardBodyType;
    cardType?: CardType;
    cardLine?: CardLine;
    onUpdate?: CollectionWidgetOnUpdate<T>;
};

/**
 * Collection card widget
 * @template T entry widget
 */
export class CollectionCardWidget<T extends ICollectionEntryWidget> extends CollectionWidget<T, Card> {

    /**
     * Constructor
     * @param {CollectionCardWidgetOptions<T>} opts
     */
    public constructor(opts: CollectionCardWidgetOptions<T>) {
        super({
            target: opts.target,
            editable: opts.editable,
            createContainer: (): Card => {
                return new Card({
                    bodyType: opts.bodyType,
                    cardType: opts.cardType,
                    cardLine: opts.cardLine
                });
            },
            bindAddButton: (card: Card): JQuery => {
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
    public override getContentElement(): JQuery {
        return this._element.getBodyElement();
    }

}
