"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarMenuItemBadge = void 0;
/**
 * Sidebar menu item badge
 */
class SidebarMenuItemBadge {
    /**
     * Span
     * @protected
     * @member {JQuery}
     */
    _span;
    /**
     * Constructor
     * @param {SidebarMenuItem} sidebarMenuItem
     * @param {SidebarMenuItemBadgeOptions} opt
     */
    constructor(sidebarMenuItem, opt) {
        this._span = jQuery('<span class="badge text-bg-info right" />').appendTo(sidebarMenuItem.getPElement());
        if (opt?.content !== undefined) {
            this.setContent(opt.content);
        }
    }
    /**
     * Set content
     * @param {string|JQuery} content
     */
    setContent(content) {
        this._span.empty().append(content);
    }
}
exports.SidebarMenuItemBadge = SidebarMenuItemBadge;
