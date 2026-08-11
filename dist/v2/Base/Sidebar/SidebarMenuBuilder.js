"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarMenuBuilder = void 0;
const SidebarMenuItem_1 = require("./SidebarMenuItem");
const SidebarMenuTree_1 = require("./SidebarMenuTree");
/**
 * SidebarMenuBuilder — build an ACL-gated sidebar menu (incl. treeview
 * sub-menus) from a declarative PageSideMenuEntry list. Generalized from the
 * per-project PageLoader menu-building loop. Supports arbitrarily deep
 * nesting (a parent with `items` renders a treeview and recurses).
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
        await SidebarMenuBuilder._buildEntries(menu, entries, access, onNavigate, activeName, 0);
        menu.initTreeview();
    }
    /**
     * Recursively build entries into a parent container (the root menu or a
     * nested treeview). Returns whether any built entry — or one of its
     * descendants — is the active one, so ancestors can highlight and open
     * themselves. `depth` (0 = top level) drives the left indentation so each
     * nesting level is visibly stepped in.
     * @param {SidebarMenu|SidebarMenuTree} parent
     * @param {PageSideMenuEntry<TRef>[]} entries
     * @param {SidebarMenuBuilderAccessFn} access
     * @param {SidebarMenuBuilderNavigateFn<TRef>|undefined} onNavigate
     * @param {string|undefined} activeName
     * @param {number} depth
     * @template TRef
     * @returns {Promise<boolean>}
     * @protected
     */
    static async _buildEntries(parent, entries, access, onNavigate, activeName, depth) {
        let anyActive = false;
        for (const entry of entries) {
            if (!await access(entry.aclRight)) {
                continue;
            }
            const menuItem = new SidebarMenuItem_1.SidebarMenuItem(parent, depth > 0);
            // Step each level in a bit further (depth 1 keeps the classic 2em).
            if (depth > 0) {
                menuItem.setIndent(0.75 + (depth * 1.25));
            }
            menuItem.setName(entry.name);
            if (entry.title !== undefined) {
                menuItem.setTitle(entry.title);
            }
            if (entry.icon) {
                menuItem.setIconClass(entry.icon);
            }
            const children = entry.items ?? [];
            const hasChildren = children.length > 0;
            // Only leaf entries navigate; a parent click toggles its treeview
            // (handled by AdminLTE 4's `data-lte-toggle="treeview"` delegation).
            if (onNavigate && !hasChildren) {
                menuItem.setClick(() => {
                    onNavigate(entry);
                });
            }
            let childActive = false;
            if (hasChildren) {
                const tree = new SidebarMenuTree_1.SidebarMenuTree(menuItem);
                childActive = await SidebarMenuBuilder._buildEntries(tree, children, access, onNavigate, activeName, depth + 1);
            }
            if ((activeName !== undefined && activeName === entry.name) || childActive) {
                menuItem.setActiv(true);
                anyActive = true;
            }
            if (childActive) {
                menuItem.setMenuOpen(true);
            }
        }
        return anyActive;
    }
}
exports.SidebarMenuBuilder = SidebarMenuBuilder;
