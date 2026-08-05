import {ImageSelect} from '../../../src/v2/Base/Content/Image/ImageSelect';
import {ImageSelectEntry} from '../../../src/v2/Base/Content/Image/ImageSelectEntry';

/**
 * ImageSelect (+ ImageSelectEntry)
 *
 * The value/list logic and the request seam are jsdom-testable; the
 * upload/camera ImageDialog is a separate dep-backed class not imported here.
 */
describe('ImageSelect', (): void => {

    afterEach((): void => {
        jQuery('body').find('ul, .dropdown-menu, .modal, .modal-backdrop, .image-fullscreen-overlay').remove();
    });

    const make = (): {
        sel: ImageSelect;
        requested: {entry: ImageSelectEntry|null};
        finished: {value: string};
    } => {
        const requested: {entry: ImageSelectEntry|null} = {entry: null};
        const finished: {value: string} = {value: ''};

        const sel = new ImageSelect({
            imageUrl: (v): string => `/img/${v}`,
            onRequestImage: (entry, accept): void => {
                requested.entry = entry;
                accept('newval');
            },
            onUploadFinish: (_entry, value): void => {
                finished.value = value;
            },
            entries: [
                {name: 'front', description: 'Front'},
                {name: 'back', description: 'Back', value: 'f2'}
            ]
        });

        sel.appendTo('body');
        return {sel, requested, finished};
    };

    test('renders a <ul> of <li> slots; empty shows add-icon, filled shows thumbnail', (): void => {
        const {sel} = make();
        const el = sel.getElement();

        expect(el.is('ul')).toBe(true);
        expect(el.children('li').length).toBe(2);
        expect(el.children('li').eq(0).find('.fa-edit').length).toBe(1); // empty slot
        expect(el.children('li').eq(1).find('img').attr('src')).toBe('/img/f2'); // filled slot
        expect(sel.countImageEntrys()).toBe(2);
        expect(sel.countSetImageEntrys()).toBe(1);
    });

    test('getValue / setValue by name', (): void => {
        const {sel} = make();

        expect(sel.getValue('back')).toBe('f2');
        expect(sel.getValue('front')).toBe('');
        expect(sel.getValue('nope')).toBeNull();

        sel.setValue('front', 'f9');
        expect(sel.getValue('front')).toBe('f9');
        expect(sel.getElement().children('li').eq(0).find('img').attr('src')).toBe('/img/f9');
        expect(sel.countSetImageEntrys()).toBe(2);
    });

    test('clicking an empty slot runs the picker + applies the accepted value', (): void => {
        const {sel, requested, finished} = make();

        sel.getElement().children('li').eq(0).trigger('click');

        expect(requested.entry).not.toBeNull();
        expect(finished.value).toBe('newval');
        expect(sel.getValue('front')).toBe('newval');
        expect(sel.getElement().children('li').eq(0).find('img').attr('src')).toBe('/img/newval');
    });

    test('label overrides merge over the defaults', (): void => {
        const sel = new ImageSelect({
            imageUrl: (v): string => v,
            onRequestImage: (): void => {},
            labels: {deleteLabel: 'Entfernen'}
        });

        expect(sel.getLabels().deleteLabel).toBe('Entfernen');
        expect(sel.getLabels().viewLabel).toBe('View image'); // default kept
    });

});
