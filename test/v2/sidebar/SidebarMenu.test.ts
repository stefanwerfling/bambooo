import {SidebarMenu} from '../../../src/v2/Base/Sidebar/SidebarMenu';
import {SidebarMenuItem} from '../../../src/v2/Base/Sidebar/SidebarMenuItem';
import {SidebarMenuItemBadge} from '../../../src/v2/Base/Sidebar/SidebarMenuItemBadge';
import {SidebarMenuTree} from '../../../src/v2/Base/Sidebar/SidebarMenuTree';

/**
 * SidebarMenu family
 */
describe('SidebarMenu', (): void => {

    test('renders nav + treeview ul', (): void => {
        const menu = new SidebarMenu();

        expect(menu.getElement().is('nav')).toBe(true);
        expect(menu.getUlElement().hasClass('sidebar-menu')).toBe(true);
    });

    test('adds items with title/icon/active and name lookup', (): void => {
        const menu = new SidebarMenu();
        const item = new SidebarMenuItem(menu);

        item.setName('dash');
        item.setTitle('Dashboard');
        item.setIconClass('fa-home');
        item.setActiv(true);

        expect(menu.getUlElement().children('li.nav-item').length).toBe(1);
        expect(item.getPElement().text()).toBe('Dashboard');
        expect(item.getLiElement().find('i.fa-home').length).toBe(1);
        expect(item.getLiElement().find('a.nav-link.active').length).toBe(1);
        expect(menu.getMenuItem('dash')).toBe(item);
        expect(menu.getMenuItem('nope')).toBeNull();
    });

    test('badge appends into the item p element', (): void => {
        const menu = new SidebarMenu();
        const item = new SidebarMenuItem(menu);
        const badge = new SidebarMenuItemBadge(item);

        badge.setContent('9');

        expect(item.getPElement().find('span.badge').text()).toBe('9');
    });

    test('tree nests sub items under the item', (): void => {
        const menu = new SidebarMenu();
        const item = new SidebarMenuItem(menu);
        item.setName('parent');

        const tree = new SidebarMenuTree(item);
        const sub = new SidebarMenuItem(tree, true);
        sub.setName('sub');

        expect(item.getLiElement().children('ul.nav-treeview').length).toBe(1);
        expect(tree.getUlElement().children('li.nav-item').length).toBe(1);
        expect(tree.getMenuItem('sub')).toBe(sub);
    });

});
