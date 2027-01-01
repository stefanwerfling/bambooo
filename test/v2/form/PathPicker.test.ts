import {PathMenu} from '../../../src/v2/Base/Content/Form/Path/PathMenu';
import {PathPicker} from '../../../src/v2/Base/Content/Form/Path/PathPicker';

/**
 * PathPicker info line
 */
describe('PathPicker', (): void => {

    const items = [
        {path: 'body', type: 'unknown', label: 'Request body'},
        {path: 'route', type: 'object'},
        {path: 'route.id', type: 'string'},
        {path: 'method', type: 'string'}
    ];

    const info = (value: string): string => new PathPicker({value: value, items: items}).getElement().find('.bambooo-path-info').text();

    test('a path inside a free value is not unknown', (): void => {
        expect(info('body.status')).toBe('Inside Request body');
        expect(info('body[0].id')).toBe('Inside Request body');
        expect(info('route.other')).toBe('Inside route');
    });

    test('a known path shows its item, a path below a plain value stays unknown', (): void => {
        expect(info('route.id')).toBe('string');
        expect(info('method.x')).toBe('Not known here - check the path.');
        expect(info('bodyx')).toBe('Not known here - check the path.');
    });

    test('container() picks the nearest free parent', (): void => {
        const menu = new PathMenu({items: [{path: 'a', type: 'object'}, {path: 'a.b', type: 'unknown'}, {path: 'a.b.c', type: 'number'}]});

        expect(menu.container('a.b.x')?.path).toBe('a.b');
        expect(menu.container('a.b.c.d')?.path).toBe('a.b');
        expect(menu.container('z')).toBeUndefined();
    });

});
