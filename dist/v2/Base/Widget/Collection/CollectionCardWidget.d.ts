import { BClass } from '../../../../Core/BTypes.js';
import { Card, CardBodyType, CardLine, CardType } from '../../Content/Card/Card';
import { Component } from '../../Component';
import { ICollectionEntryWidget } from './CollectionEntryWidget';
import { CollectionWidget, CollectionWidgetOnUpdate } from './CollectionWidget';
/**
 * Collection card widget options
 */
export type CollectionCardWidgetOptions<T extends ICollectionEntryWidget> = {
    target?: Component | JQuery | string;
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
export declare class CollectionCardWidget<T extends ICollectionEntryWidget> extends CollectionWidget<T, Card> {
    /**
     * Constructor
     * @param {CollectionCardWidgetOptions<T>} opts
     */
    constructor(opts: CollectionCardWidgetOptions<T>);
    /**
     * Entries live in the card body.
     * @returns {JQuery}
     */
    getContentElement(): JQuery;
}
