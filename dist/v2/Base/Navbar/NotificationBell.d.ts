import { ActionListItem } from '../Content/List/ActionList';
import { NavbarPosition } from './NavbarPosition';
/**
 * Loads the dropdown items when the bell opens
 */
export type NotificationBellLoadFn = () => Promise<ActionListItem[]>;
/**
 * NotificationBell options
 */
export type NotificationBellOptions = {
    /**
     * icon classes, default 'fas fa-bell'
     */
    icon?: string;
    /**
     * tooltip
     */
    title?: string;
    /**
     * header above the items
     */
    header?: string;
    /**
     * text without items
     */
    emptyText?: string;
    /**
     * footer link, e.g. "Open inbox"
     */
    footer?: {
        title: string;
        onClick: () => void;
    };
    /**
     * items of the dropdown, loaded on open
     */
    load?: NotificationBellLoadFn;
};
/**
 * NotificationBell - navbar item with a count badge (red when `alert`) and a dropdown of items (ActionList items,
 * loaded on open) plus an optional footer link. The dropdown closes on outside clicks and after an item click.
 */
export declare class NotificationBell {
    /**
     * li element
     * @protected
     * @member {JQuery<HTMLLIElement>}
     */
    protected _element: JQuery<HTMLLIElement>;
    /**
     * badge
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _badge: JQuery<HTMLSpanElement>;
    /**
     * dropdown menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _menu: JQuery<HTMLDivElement>;
    /**
     * options
     * @protected
     * @member {NotificationBellOptions}
     */
    protected _options: NotificationBellOptions;
    /**
     * outside click handler
     * @protected
     */
    protected _outside: (e: JQuery.ClickEvent) => void;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {NotificationBellOptions} opt
     */
    constructor(navbarPosition: NavbarPosition, opt?: NotificationBellOptions);
    /**
     * Return the li element
     * @returns {JQuery<HTMLLIElement>}
     */
    getElement(): JQuery<HTMLLIElement>;
    /**
     * Set the count (0 hides the badge); alert = red badge
     * @param {number} count
     * @param {boolean} alert
     */
    setCount(count: number, alert?: boolean): void;
    /**
     * Set the tooltip
     * @param {string} title
     */
    setTitle(title: string): void;
    /**
     * Dropdown is open
     * @returns {boolean}
     */
    isOpen(): boolean;
    /**
     * Open or close
     */
    toggle(): void;
    /**
     * Open and load the items
     * @returns {Promise<void>}
     */
    open(): Promise<void>;
    /**
     * Close
     */
    close(): void;
    /**
     * Show items in the dropdown
     * @param {ActionListItem[]} items
     */
    setItems(items: ActionListItem[]): void;
    /**
     * Remove the bell
     */
    destroy(): void;
}
