import { Widget, WidgetOptions } from '../../Widget';
import { BadgeType } from '../Badge/Badge';
import { ButtonClass } from '../Button/ButtonClass';
import { EmptyState } from '../Empty/EmptyState';
/**
 * Badge of an ActionList item
 */
export type ActionListBadge = {
    text: string;
    type?: BadgeType | `${BadgeType}`;
};
/**
 * Button of an ActionList item
 */
export type ActionListAction = {
    title: string;
    /**
     * icon classes, e.g. 'fa-solid fa-play'
     */
    icon?: string;
    btnClass?: ButtonClass | `${ButtonClass}`;
    /**
     * show only the icon (title as tooltip)
     */
    iconOnly?: boolean;
    onClick: () => void;
};
/**
 * Item of an ActionList (all texts are plain text)
 */
export type ActionListItem = {
    id: string;
    title: string;
    subtitle?: string;
    /**
     * icon classes in front of the title
     */
    icon?: string;
    badges?: ActionListBadge[];
    /**
     * small text on the right, e.g. a due date or the age
     */
    meta?: string;
    /**
     * meta in red, e.g. overdue
     */
    metaAlert?: boolean;
    /**
     * click on the item (the actions do not trigger it)
     */
    onClick?: () => void;
    actions?: ActionListAction[];
};
/**
 * ActionList options
 */
export type ActionListOptions = WidgetOptions & {
    items?: ActionListItem[];
    /**
     * text when empty ('' = nothing)
     */
    emptyText?: string;
    /**
     * icon when empty
     */
    emptyIcon?: string;
    /**
     * flush (no outer borders, inside cards)
     */
    flush?: boolean;
};
/**
 * ActionList - a list of things to act on (tasks, processes, notifications): title, subtitle, badges, a meta text
 * (due date, age) and buttons per item; the item itself can be clickable. Built on Bootstrap list groups.
 */
export declare class ActionList extends Widget {
    /**
     * list element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _list: JQuery<HTMLDivElement>;
    /**
     * empty state
     * @protected
     * @member {EmptyState}
     */
    protected _empty: EmptyState;
    /**
     * items
     * @protected
     * @member {ActionListItem[]}
     */
    protected _items: ActionListItem[];
    /**
     * Constructor
     * @param {ActionListOptions} opt
     */
    constructor(opt?: ActionListOptions);
    /**
     * Replace the items
     * @param {ActionListItem[]} items
     */
    setItems(items: ActionListItem[]): void;
    /**
     * Return the items
     * @returns {ActionListItem[]}
     */
    getItems(): ActionListItem[];
    /**
     * Set the empty text
     * @param {string} text
     * @param {string} [title]
     */
    setEmptyText(text: string, title?: string): void;
    /**
     * Element of one item (also used by NotificationBell)
     * @param {ActionListItem} item
     * @param {string} [tag] div, a or button
     * @returns {JQuery}
     */
    static renderItem(item: ActionListItem, tag?: string): JQuery;
}
