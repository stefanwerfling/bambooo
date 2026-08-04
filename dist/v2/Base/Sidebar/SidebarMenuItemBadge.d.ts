import { SidebarMenuItem } from './SidebarMenuItem';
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
     */
    constructor(sidebarMenuItem: SidebarMenuItem);
    /**
     * Set content
     * @param {string|JQuery} content
     */
    setContent(content: string | JQuery): void;
}
