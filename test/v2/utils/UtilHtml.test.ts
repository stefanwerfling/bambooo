import {UtilHtml} from '../../../src/Core/Utils/UtilHtml';
import {ContextMenu} from '../../../src/v2/Base/Content/ContextMenu/ContextMenu';
import {Select} from '../../../src/v2/Base/Content/Form/Select';
import {SidebarUserPanel} from '../../../src/v2/Base/Sidebar/SidebarUserPanel';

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

});
