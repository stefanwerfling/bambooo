import { SidebarMenuItem } from './SidebarMenuItem';
/**
 * SidebarMenuTree
 */
export declare class SidebarMenuTree {
    /**
     * ul element
     * @protected
     * @member {JQuery}
     */
    protected _ulElement: JQuery;
    /**
     * Items
     * @protected
     * @member {SidebarMenuItem[]}
     */
    protected _items: SidebarMenuItem[];
    /**
     * Constructor
     * @param {SidebarMenuItem} sidebarMenuItem
     */
    constructor(sidebarMenuItem: SidebarMenuItem);
    /**
     * Get ul element
     * @returns {JQuery}
     */
    getUlElement(): JQuery;
    /**
     * Add menu item
     * @param {SidebarMenuItem} menuItem
     */
    addMenuItem(menuItem: SidebarMenuItem): void;
    /**
     * Return a menu item by name
     * @param {string} name
     * @returns {SidebarMenuItem|null}
     */
    getMenuItem(name: string): SidebarMenuItem | null;
}
