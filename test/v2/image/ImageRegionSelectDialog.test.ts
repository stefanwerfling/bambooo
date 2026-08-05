import {ImageRegionSelectDialog, ImageRegionSelectResult} from '../../../src/v2/Base/Content/Image/ImageRegionSelectDialog';

/**
 * ImageRegionSelectDialog
 *
 * Canvas rendering + pointer selection aren't available under jsdom; the
 * rotation toolbar + confirm wiring (DOM-only) are covered here.
 */
describe('ImageRegionSelectDialog', (): void => {

    afterEach((): void => {
        jQuery('body').find('.modal, .modal-backdrop').remove();
    });

    test('renders a rotation toolbar, canvas stage and footer buttons', (): void => {
        const dialog = new ImageRegionSelectDialog();
        const el = dialog.getElement();

        expect(el.find('.image-region-stage').length).toBe(1);
        expect(el.find('canvas').length).toBe(1);
        expect(el.find('.fa-undo').length).toBe(1); // rotate left
        expect(el.find('.fa-redo').length).toBe(1); // rotate right
        expect(el.find('.fa-image').length).toBe(1); // full-image button
        expect(el.find('.badge').text()).toBe('0,0°');
    });

    test('rotate buttons + reset update the effective-angle label', (): void => {
        const dialog = new ImageRegionSelectDialog();
        const el = dialog.getElement();
        const badge = el.find('.badge');
        const rotRight = el.find('.fa-redo').closest('button');
        const reset = el.find('.fa-times-circle').closest('button');

        rotRight.trigger('click');
        expect(badge.text()).toBe('90,0°');

        rotRight.trigger('click');
        expect(badge.text()).toBe('180,0°');

        rotRight.trigger('click');
        expect(badge.text()).toBe('-90,0°'); // 270 normalizes into (-180, 180]

        reset.trigger('click');
        expect(badge.text()).toBe('0,0°');
    });

    test('full-image button confirms with region null + current rotation', (): void => {
        let result: ImageRegionSelectResult|null = null;

        const dialog = new ImageRegionSelectDialog({
            onConfirm: (r): void => {
                result = r;
            }
        });

        const el = dialog.getElement();
        el.find('.fa-redo').closest('button').trigger('click'); // rotate to 90
        el.find('.fa-image').closest('button').trigger('click'); // full image

        expect(result).not.toBeNull();
        expect((result as unknown as ImageRegionSelectResult).region).toBeNull();
        expect((result as unknown as ImageRegionSelectResult).rotation).toBe(90);
    });

    test('withFullImageButton:false hides the full-image button', (): void => {
        const dialog = new ImageRegionSelectDialog({withFullImageButton: false});
        expect(dialog.getElement().find('.fa-image').length).toBe(0);
    });

});
