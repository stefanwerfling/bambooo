"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarMenuBuilder = void 0;
const SidebarMenuItem_1 = require("./SidebarMenuItem");
const SidebarMenuTree_1 = require("./SidebarMenuTree");
/**
 * SidebarMenuBuilder — build an ACL-gated sidebar menu (incl. treeview
 * sub-menus) from a declarative PageSideMenuEntry list. Generalized from the
 * per-project PageLoader menu-building loop.
 */
class SidebarMenuBuilder {
    /**
     * Build the menu into the given SidebarMenu.
     * @param {SidebarMenu} menu
     * @param {PageSideMenuEntry<TRef>[]} entries
     * @param {SidebarMenuBuilderOptions<TRef>} options
     * @template TRef
     * @returns {Promise<void>}
     */
    static async build(menu, entries, options) {
        const access = options?.access ?? (() => true);
        const onNavigate = options?.onNavigate;
        const activeName = options?.activeName;
        for (const entry of entries) {
            if (!await access(entry.aclRight)) {
                continue;
            }
            const menuItem = new SidebarMenuItem_1.SidebarMenuItem(menu);
            menuItem.setName(entry.name);
            if (entry.title !== undefined) {
                menuItem.setTitle(entry.title);
            }
            if (entry.icon) {
                menuItem.setIconClass(entry.icon);
            }
            const hasChildren = Boolean(entry.items && entry.items.length > 0);
            // A parent with children toggles its treeview submenu (handled by
            // AdminLTE 4's `data-lte-toggle="treeview"` click delegation);
            // attaching a navigate handler here would swallow that toggle. Only
            // leaf entries navigate.
            if (onNavigate && !hasChildren) {
                menuItem.setClick(() => {
                    onNavigate(entry);
                });
            }
            let isSubActive = false;
            if (entry.items && entry.items.length > 0) {
                const tree = new SidebarMenuTree_1.SidebarMenuTree(menuItem);
                for (const sub of entry.items) {
                    if (!await access(sub.aclRight)) {
                        continue;
                    }
                    const subItem = new SidebarMenuItem_1.SidebarMenuItem(tree, true);
                    subItem.setName(sub.name);
                    if (sub.title !== undefined) {
                        subItem.setTitle(sub.title);
                    }
                    if (sub.icon) {
                        subItem.setIconClass(sub.icon);
                    }
                    if (onNavigate) {
                        subItem.setClick(() => {
                            onNavigate(sub);
                        });
                    }
                    if (activeName !== undefined && activeName === sub.name) {
                        subItem.setActiv(true);
                        isSubActive = true;
                    }
                }
            }
            if (activeName !== undefined && (activeName === entry.name || isSubActive)) {
                menuItem.setActiv(true);
            }
            if (isSubActive) {
                menuItem.setMenuOpen(true);
            }
        }
        menu.initTreeview();
    }
}
exports.SidebarMenuBuilder = SidebarMenuBuilder;
