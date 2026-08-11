import { PageSideMenuEntry } from './PageSideMenuEntry';
import { SidebarMenu } from './SidebarMenu';
import { SidebarMenuTree } from './SidebarMenuTree';
/**
 * Access predicate — return whether the given ACL right is granted.
 */
export type SidebarMenuBuilderAccessFn = (right?: string) => boolean | Promise<boolean>;
/**
 * Navigate handler — called when a menu entry is clicked.
 * @template TRef
 */
export type SidebarMenuBuilderNavigateFn<TRef> = (entry: PageSideMenuEntry<TRef>) => void;
/**
 * SidebarMenuBuilder options
 * @template TRef
 */
export type SidebarMenuBuilderOptions<TRef> = {
    access?: SidebarMenuBuilderAccessFn;
    onNavigate?: SidebarMenuBuilderNavigateFn<TRef>;
    activeName?: string;
};
/**
 * SidebarMenuBuilder — build an ACL-gated sidebar menu (incl. treeview
 * sub-menus) from a declarative PageSideMenuEntry list. Generalized from the
 * per-project PageLoader menu-building loop. Supports arbitrarily deep
 * nesting (a parent with `items` renders a treeview and recurses).
 */
export declare class SidebarMenuBuilder {
    /**
     * Build the menu into the given SidebarMenu.
     * @param {SidebarMenu} menu
     * @param {PageSideMenuEntry<TRef>[]} entries
     * @param {SidebarMenuBuilderOptions<TRef>} options
     * @template TRef
     * @returns {Promise<void>}
     */
    static build<TRef>(menu: SidebarMenu, entries: PageSideMenuEntry<TRef>[], options?: SidebarMenuBuilderOptions<TRef>): Promise<void>;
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
    protected static _buildEntries<TRef>(parent: SidebarMenu | SidebarMenuTree, entries: PageSideMenuEntry<TRef>[], access: SidebarMenuBuilderAccessFn, onNavigate: SidebarMenuBuilderNavigateFn<TRef> | undefined, activeName: string | undefined, depth: number): Promise<boolean>;
}
