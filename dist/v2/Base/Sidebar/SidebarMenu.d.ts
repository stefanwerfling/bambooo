import { Widget, WidgetOptions } from '../Widget';
import { SidebarMenuItem } from './SidebarMenuItem';
/**
 * SidebarMenu options
 */
export type SidebarMenuOptions = WidgetOptions & {
    /**
     * Initial menu items
     * @member {SidebarMenuItem[]}
     */
    items?: SidebarMenuItem[];
};
/**
 * SidebarMenu object (the sidebar nav + treeview list)
 */
export declare class SidebarMenu extends Widget {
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
     * @param {SidebarMenuOptions} opt
     */
    constructor(opt?: SidebarMenuOptions);
    /**
     * Get nav element
     * @returns {JQuery}
     */
    getNavElement(): JQuery;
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
     * Clear all menu items
     */
    clear(): void;
    /**
     * Get menu item by name
     * @param {string} name
     * @returns {SidebarMenuItem|null}
     */
    getMenuItem(name: string): SidebarMenuItem | null;
    /**
     * initTreeview
     */
    initTreeview(): void;
}
