import {UtilHtml} from '../../../src/Core/Utils/UtilHtml';
import {ContextMenu} from '../../../src/v2/Base/Content/ContextMenu/ContextMenu';
import {Select} from '../../../src/v2/Base/Content/Form/Select';
import {SidebarUserPanel} from '../../../src/v2/Base/Sidebar/SidebarUserPanel';
import {SidebarLogo} from '../../../src/v2/Base/Sidebar/SidebarLogo';
import {Preloader} from '../../../src/v2/Base/Preloader';
import {DateRangeButton} from '../../../src/v2/Base/Content/Form/DateRangeButton';
import {RangeFilter} from '../../../src/v2/Base/Content/Filter/RangeFilter';

/**
 * Payload that runs script when it is parsed as HTML
 */
const XSS = '"><img src=x onerror="window.__xss=1">';

/**
 * UtilHtml
 */
describe('UtilHtml', (): void => {

    test('escape covers text and quoted attributes', (): void => {
        expect(UtilHtml.escape('<a href="x">\'&\'</a>')).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
        expect(UtilHtml.escape(null)).toBe('');
        expect(UtilHtml.escape(undefined)).toBe('');
        expect(UtilHtml.escape(42)).toBe('42');
    });

    test('text returns a text node that is never parsed', (): void => {
        const div = jQuery('<div/>').append(UtilHtml.text(XSS));

        expect(div.find('img').length).toBe(0);
        expect(div.text()).toBe(XSS);
    });

});

/**
 * Data reaches the DOM as text in the templated components
 */
describe('escaped templates', (): void => {

    test('Select option key and label', (): void => {
        const select = new Select();

        select.addValue({key: XSS, value: XSS});

        const option = select.getElement().find('option');

        expect(select.getElement().find('img').length).toBe(0);
        expect(option.attr('value')).toBe(XSS);
        expect(option.text()).toBe(XSS);
    });

    test('SidebarUserPanel username', (): void => {
        const panel = new SidebarUserPanel();

        panel.setUsername(XSS);
        panel.render();

        expect(panel.getElement().find('img').length).toBe(0);
        expect(panel.getElement().find('.info a').text()).toBe(XSS);
    });

    test('ContextMenu label', (): void => {
        const menu = new ContextMenu();

        menu.addItem({label: XSS, onClick: (): void => undefined});

        expect(menu.getElement().find('img').length).toBe(0);
        expect(menu.getElement().text()).toContain(XSS);
    });

    test('Preloader image src and alt', (): void => {
        const preloader = new Preloader();

        preloader.setImage('logo.png', XSS);

        const img = preloader.getElement().find('img');

        expect(img.length).toBe(1);
        expect(img.attr('alt')).toBe(XSS);
        expect(img.attr('src')).toBe('logo.png');
    });

    test('DateRangeButton label and RangeFilter label/placeholder', (): void => {
        const btn = new DateRangeButton({label: XSS});
        const rf = new RangeFilter({label: XSS, placeholderMin: XSS});

        expect(btn.getElement().find('img').length).toBe(0);
        expect(btn.getElement().find('span.label').text()).toBe(XSS);
        expect(rf.getElement().find('img').length).toBe(0);
        expect(rf.getElement().find('input').first().attr('placeholder')).toBe(XSS);
    });

    test('SidebarLogo title as text, class string split by spaces', (): void => {
        const logo = new SidebarLogo({title: {text: XSS, class: 'fw-bold text-info'}});
        const span = logo.getElement().find('.brand-text');

        expect(logo.getElement().find('img').length).toBe(0);
        expect(span.text()).toBe(XSS);
        expect(span.hasClass('fw-bold') && span.hasClass('text-info')).toBe(true);
        expect(span.hasClass('f')).toBe(false);
    });

});
