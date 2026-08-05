import {InfoDialogLink} from '../../../src/v2/Base/Content/Dialog/InfoDialogLink';

/**
 * InfoDialogLink
 */
describe('InfoDialogLink', (): void => {

    afterEach((): void => {
        jQuery('.modal').remove();
        jQuery('#el').remove();
    });

    test('sets pointer cursor + tooltip hint attributes', (): void => {
        const el = jQuery('<span id="el">i</span>').appendTo('body');

        InfoDialogLink.attach(el, {
            title: 'Info',
            content: 'hello',
            hint: 'Click for more'
        });

        expect(el.css('cursor')).toBe('pointer');
        expect(el.attr('data-bs-toggle')).toBe('tooltip');
        expect(el.attr('data-bs-title')).toBe('Click for more');
    });

    test('cursor:false leaves the cursor untouched and omits tooltip', (): void => {
        const el = jQuery('<span id="el">i</span>').appendTo('body');

        InfoDialogLink.attach(el, {
            title: 'Info',
            content: 'x',
            cursor: false
        });

        expect(el.css('cursor')).not.toBe('pointer');
        expect(el.attr('data-bs-toggle')).toBeUndefined();
    });

    test('click opens a DialogInfo carrying the (lazily built) content', (): void => {
        const el = jQuery('<span id="el">i</span>').appendTo('body');
        let built = 0;

        InfoDialogLink.attach(el, {
            title: 'More info',
            content: (): string => {
                built++;
                return '<p class="info-body">lazy content</p>';
            }
        });

        // content thunk not called until click
        expect(built).toBe(0);

        el.trigger('click');

        expect(built).toBe(1);
        const modal = jQuery('body').find('.modal').last();
        expect(modal.length).toBe(1);
        expect(modal.find('.info-body').text()).toBe('lazy content');
        expect(modal.text()).toContain('More info');
    });

});
