import {SidebarMenuItem} from './SidebarMenuItem';

/**
 * SidebarMenuItemBadge options
 */
export type SidebarMenuItemBadgeOptions = {

    /**
     * Badge content
     * @member {string|JQuery}
     */
    content?: string|JQuery;
};

/**
 * Sidebar menu item badge
 */
export class SidebarMenuItemBadge {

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
    public constructor(sidebarMenuItem: SidebarMenuItem, opt?: SidebarMenuItemBadgeOptions) {
        this._span = jQuery('<span class="badge text-bg-info right" />').appendTo(sidebarMenuItem.getPElement());

        if (opt?.content !== undefined) {
            this.setContent(opt.content);
        }
    }

    /**
     * Set content
     * @param {string|JQuery} content
     */
    public setContent(content: string|JQuery): void {
        this._span.empty().append(content);
    }

}
