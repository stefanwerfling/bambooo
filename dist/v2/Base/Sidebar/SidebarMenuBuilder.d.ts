import { PageSideMenuEntry } from './PageSideMenuEntry';
import { SidebarMenu } from './SidebarMenu';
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
 * per-project PageLoader menu-building loop.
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
}
