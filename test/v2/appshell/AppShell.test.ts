import {MainSidebar} from '../../../src/v2/Base/MainSidebar';
import {Navbar} from '../../../src/v2/Base/Navbar/Navbar';
import {SidebarMenu} from '../../../src/v2/Base/Sidebar/SidebarMenu';
import {SidebarMenuBuilder} from '../../../src/v2/Base/Sidebar/SidebarMenuBuilder';

/**
 * SidebarMenuBuilder
 */
describe('SidebarMenuBuilder', (): void => {

    test('builds an ACL-gated menu with treeview, active marking and navigation', async(): Promise<void> => {
        const menu = new SidebarMenu();
        const navigated: string[] = [];

        await SidebarMenuBuilder.build(menu, [
            {name: 'dash', title: 'Dashboard', icon: 'fas fa-home', aclRight: 'dash_read'},
            {
                name: 'settings',
                title: 'Settings',
                icon: 'fas fa-cogs',
                aclRight: 'settings_read',
                items: [
                    {name: 'users', title: 'Users', aclRight: 'users_read'},
                    {name: 'secret', title: 'Secret', aclRight: 'secret_read'}
                ]
            },
            {name: 'hidden', title: 'Hidden', aclRight: 'nope'}
        ], {
            access: (right): boolean => right !== 'secret_read' && right !== 'nope',
            onNavigate: (entry): void => {
                navigated.push(entry.name);
            },
            activeName: 'users'
        });

        // top level: dash + settings (hidden denied)
        expect(menu.getUlElement().children('li.nav-item').length).toBe(2);
        expect(menu.getMenuItem('dash')).not.toBeNull();
        expect(menu.getMenuItem('hidden')).toBeNull();

        // settings sub tree: users only (secret denied)
        const settings = menu.getMenuItem('settings');
        expect(settings).not.toBeNull();
        expect(settings!.getLiElement().find('ul.nav-treeview li.nav-item').length).toBe(1);

        // active marking: users active -> settings active too
        expect(settings!.getLiElement().find('a.nav-link.active').length).toBeGreaterThanOrEqual(1);

        // navigation
        menu.getMenuItem('dash')!.getLiElement().find('a').trigger('click');
        expect(navigated).toContain('dash');
    });

    test('default access allows everything', async(): Promise<void> => {
        const menu = new SidebarMenu();

        await SidebarMenuBuilder.build(menu, [
            {name: 'a', title: 'A'},
            {name: 'b', title: 'B'}
        ]);

        expect(menu.getUlElement().children('li.nav-item').length).toBe(2);
    });

});

/**
 * Navbar / MainSidebar getters (infra fixes)
 */
describe('App shell infra getters', (): void => {

    test('Navbar exposes left + lazily-created right positions', (): void => {
        const navbar = new Navbar();

        expect(navbar.getLeftNavbar().getElement().is('ul')).toBe(true);

        const right = navbar.getRightNavbar();
        expect(right.getElement().hasClass('navbar-nav')).toBe(true);
        expect(right.getElement().hasClass('ml-auto')).toBe(true);
        expect(navbar.getRightNavbar()).toBe(right);
    });

    test('MainSidebar lazily creates a Sidebar with a menu', (): void => {
        const mainSidebar = new MainSidebar();
        const sidebar = mainSidebar.getSidebar();

        expect(sidebar.getMenu()).not.toBeNull();
        expect(mainSidebar.getSidebar()).toBe(sidebar);
    });

});
