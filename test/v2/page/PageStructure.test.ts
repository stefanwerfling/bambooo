import {ColumnContent} from '../../../src/v2/Base/ColumnContent';
import {Content} from '../../../src/v2/Base/Content';
import {ContentCol, ContentColSize} from '../../../src/v2/Base/Content/ContentCol';
import {ContentDisable} from '../../../src/v2/Base/Content/ContentDisable';
import {ContentRow, ContentRowClass} from '../../../src/v2/Base/Content/ContentRow';
import {ContentWrapper} from '../../../src/v2/Base/ContentWrapper';
import {ControlSidebar} from '../../../src/v2/Base/ControlSidebar';
import {Footer} from '../../../src/v2/Base/Footer';

/**
 * Page structure
 */
describe('Page structure', (): void => {

    test('Content adds a container-fluid; Row/Col nest inside', (): void => {
        const content = new Content(jQuery('<div class="content-wrapper"/>'));

        expect(content.getContentFluidElement().hasClass('container-fluid')).toBe(true);

        const row = new ContentRow(content, ContentRowClass.mb2);
        expect(content.getContentFluidElement().children('.row.mb-2').length).toBe(1);

        new ContentCol(row, ContentColSize.colMd6);
        expect(row.getElement().children('.col-md-6').length).toBe(1);
    });

    test('ContentWrapper builds header + content, title settable', (): void => {
        const el = jQuery('<div/>');
        const wrapper = new ContentWrapper(el);

        expect(el.children('.app-content-header').length).toBe(1);
        expect(el.children('.app-content').length).toBe(1);

        wrapper.getContentHeader().setTitle('Dashboard');
        expect(el.find('#ch_title h1').text()).toBe('Dashboard');
        expect(wrapper.getContent().getContentFluidElement().hasClass('container-fluid')).toBe(true);
    });

    test('ColumnContent stacks with <br> separators', (): void => {
        const cc = new ColumnContent(['a', 'b']);

        expect(cc.getElement().find('br').length).toBe(1);
        expect(cc.getElement().text()).toBe('ab');
    });

    test('ContentDisable is a dark overlay', (): void => {
        const cd = new ContentDisable();

        expect(cd.getElement().hasClass('overlay')).toBe(true);
        expect(cd.getElement().hasClass('dark')).toBe(true);
    });

    test('Footer + ControlSidebar adopt their elements', (): void => {
        const footer = new Footer(jQuery('<footer class="main-footer"/>'));
        expect(footer.getElement().find('#ccc_copyright').length).toBe(1);
        expect(footer.getElement().find('.float-end').length).toBe(1);

        const cs = new ControlSidebar(jQuery('<aside class="control-sidebar"/>'));
        expect(cs.getElement().is('aside')).toBe(true);
    });

});
