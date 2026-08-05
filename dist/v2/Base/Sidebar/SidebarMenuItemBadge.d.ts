import { SidebarMenuItem } from './SidebarMenuItem';
/**
 * SidebarMenuItemBadge options
 */
export type SidebarMenuItemBadgeOptions = {
    /**
     * Badge content
     * @member {string|JQuery}
     */
    content?: string | JQuery;
};
/**
 * Sidebar menu item badge
 */
export declare class SidebarMenuItemBadge {
    /**
     * Span
     * @protected
     * @member {JQuery}
     */
    protected _span: JQuery;
    /**
     * Constructor
     * @param {SidebarMenuItem} sidebarMenuItem
     * @param {SidebarMenuItemBadgeOptions} opt
     */
    constructor(sidebarMenuItem: SidebarMenuItem, opt?: SidebarMenuItemBadgeOptions);
    /**
     * Set content
     * @param {string|JQuery} content
     */
    setContent(content: string | JQuery): void;
}
