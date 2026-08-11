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
 * per-project PageLoader menu-building loop. Supports arbitrarily deep
 * nesting (a parent with `items` renders a treeview and recurses).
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
    protected static async _buildEntries<TRef>(
        parent: SidebarMenu|SidebarMenuTree,
        entries: PageSideMenuEntry<TRef>[],
        access: SidebarMenuBuilderAccessFn,
        onNavigate: SidebarMenuBuilderNavigateFn<TRef>|undefined,
        activeName: string|undefined,
        depth: number
    ): Promise<boolean> {
        let anyActive = false;

        for (const entry of entries) {
            if (!await access(entry.aclRight)) {
                continue;
            }

            const menuItem = new SidebarMenuItem(parent, depth > 0);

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
                menuItem.setClick((): void => {
                    onNavigate(entry);
                });
            }

            let childActive = false;

            if (hasChildren) {
                const tree = new SidebarMenuTree(menuItem);
                childActive = await SidebarMenuBuilder._buildEntries(
                    tree,
                    children,
                    access,
                    onNavigate,
                    activeName,
                    depth + 1
                );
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
