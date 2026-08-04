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

    test('first tab is active and uses Bootstrap 5 attributes', (): void => {
        const nav = new NavTab();
        const tab = nav.addTab('First');

        expect(tab.title.hasClass('nav-link')).toBe(true);
        expect(tab.title.hasClass('active')).toBe(true);
        expect(tab.title.attr('data-bs-toggle')).toBe('pill');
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

});
