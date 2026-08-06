import {NavTab} from '../../../src/v2/Base/Content/Tab/NavTab';

/**
 * NavTab
 */
describe('NavTab', (): void => {

    test('renders a nav-tabs list and a tab-content body', (): void => {
        const nav = new NavTab();

        expect(nav.getElement().find('ul.nav-tabs').length).toBe(1);
        expect(nav.getElement().find('div.tab-content').length).toBe(1);
    });

    test('first tab is active', (): void => {
        const nav = new NavTab();
        const tab = nav.addTab('First');

        expect(tab.title.hasClass('nav-link')).toBe(true);
        expect(tab.title.hasClass('active')).toBe(true);
        expect(tab.title.text()).toBe('First');
        expect(tab.body.hasClass('tab-pane')).toBe(true);
        expect(tab.body.hasClass('active')).toBe(true);
        expect(tab.body.hasClass('show')).toBe(true);
    });

    test('subsequent tabs are not active', (): void => {
        const nav = new NavTab();
        nav.addTab('First');
        const second = nav.addTab('Second');

        expect(second.title.hasClass('active')).toBe(false);
        expect(second.body.hasClass('active')).toBe(false);
    });

    test('clicking a tab activates its panel and deactivates the others', (): void => {
        const nav = new NavTab();
        const first = nav.addTab('First');
        const second = nav.addTab('Second');

        second.title.trigger('click');

        expect(second.title.hasClass('active')).toBe(true);
        expect(second.body.hasClass('active')).toBe(true);
        expect(second.body.hasClass('show')).toBe(true);
        expect(first.title.hasClass('active')).toBe(false);
        expect(first.body.hasClass('active')).toBe(false);
        expect(first.body.hasClass('show')).toBe(false);
    });

    test('switching is scoped to the instance despite colliding ids', (): void => {
        const navA = new NavTab({navId: 'dup'});
        const a1 = navA.addTab('A1', 'shared');
        navA.addTab('A2');

        const navB = new NavTab({navId: 'dup'});
        const b1 = navB.addTab('B1', 'shared');
        const b2 = navB.addTab('B2');

        // Both instances have a pane with id "shared-content".
        b2.title.trigger('click');

        // navB switched…
        expect(b2.body.hasClass('active')).toBe(true);
        expect(b1.body.hasClass('active')).toBe(false);
        // …and navA is untouched.
        expect(a1.body.hasClass('active')).toBe(true);
    });

});
