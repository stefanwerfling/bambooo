import {PageSideMenuEntry} from './PageSideMenuEntry';
import {SidebarMenu} from './SidebarMenu';
import {SidebarMenuItem} from './SidebarMenuItem';
import {SidebarMenuTree} from './SidebarMenuTree';

/**
 * Access predicate — return whether the given ACL right is granted.
 */
export type SidebarMenuBuilderAccessFn = (right?: string) => boolean|Promise<boolean>;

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
export class SidebarMenuBuilder {

    /**
     * Build the menu into the given SidebarMenu.
     * @param {SidebarMenu} menu
     * @param {PageSideMenuEntry<TRef>[]} entries
     * @param {SidebarMenuBuilderOptions<TRef>} options
     * @template TRef
     * @returns {Promise<void>}
     */
    public static async build<TRef>(
        menu: SidebarMenu,
        entries: PageSideMenuEntry<TRef>[],
        options?: SidebarMenuBuilderOptions<TRef>
    ): Promise<void> {
        const access: SidebarMenuBuilderAccessFn = options?.access ?? ((): boolean => true);
        const onNavigate = options?.onNavigate;
        const activeName = options?.activeName;

        for (const entry of entries) {
            if (!await access(entry.aclRight)) {
                continue;
            }

            const menuItem = new SidebarMenuItem(menu);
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
                menuItem.setClick((): void => {
                    onNavigate(entry);
                });
            }

            let isSubActive = false;

            if (entry.items && entry.items.length > 0) {
                const tree = new SidebarMenuTree(menuItem);

                for (const sub of entry.items) {
                    if (!await access(sub.aclRight)) {
                        continue;
                    }

                    const subItem = new SidebarMenuItem(tree, true);
                    subItem.setName(sub.name);

                    if (sub.title !== undefined) {
                        subItem.setTitle(sub.title);
                    }

                    if (sub.icon) {
                        subItem.setIconClass(sub.icon);
                    }

                    if (onNavigate) {
                        subItem.setClick((): void => {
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
