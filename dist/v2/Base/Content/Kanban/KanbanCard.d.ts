import { Card, CardOptions, CardType } from '../Card/Card';
import { KanbanEntryCard } from './KanbanEntryCard';
/**
 * KanbanCard options
 */
export type KanbanCardOptions = CardOptions;
/**
 * KanbanCard object
 */
export declare class KanbanCard extends Card {
    /**
     * Constructor
     * @param {KanbanCardOptions} opt
     */
    constructor(opt?: KanbanCardOptions);
    /**
     * Create an entry
     * @param {string|JQuery} title
     * @param {CardType} cardType
     * @returns {KanbanEntryCard}
     */
    createEntry(title: string | JQuery, cardType?: CardType): KanbanEntryCard;
}
