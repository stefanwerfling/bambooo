import { CardType } from '../Card/Card';
import { Widget, WidgetOptions } from '../../Widget';
import { KanbanCard } from './KanbanCard';
/**
 * KanbanBoard options
 */
export type KanbanBoardOptions = WidgetOptions & {
    heightPercent?: number;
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
