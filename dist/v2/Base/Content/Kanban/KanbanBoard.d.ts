import { CardType } from '../Card/Card';
import { Widget, WidgetOptions } from '../../Widget';
import { KanbanCard } from './KanbanCard';
/**
 * KanbanBoard options
 */
export type KanbanBoardOptions = WidgetOptions & {
    heightPercent?: number;
    /**
     * kanban cards created on the board (entries nested per card)
     * @member {{title: string|JQuery; cardType?: CardType; entries?: {title: string|JQuery; cardType?: CardType}[]}[]}
     */
    cards?: {
        title: string | JQuery;
        cardType?: CardType;
        entries?: {
            title: string | JQuery;
            cardType?: CardType;
        }[];
    }[];
};
/**
 * Kanban Board
 */
export declare class KanbanBoard extends Widget {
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
    constructor(opt?: KanbanBoardOptions);
    /**
     * Create a Kanban card
     * @param {string|JQuery} title
     * @param {CardType} cardType
     * @returns {KanbanCard}
     */
    createKanbanCard(title: string | JQuery, cardType?: CardType): KanbanCard;
}
