import {SchemaFieldFactory} from '../../../src/v2/Base/Content/Form/Schema/SchemaFieldFactory';
import {VtsSchemaForm} from '../../../src/v2/Base/Content/Form/VtsSchemaForm';

const SCHEMA = {
    type: 'object',
    items: {
        url: {type: 'string', description: 'Target <b>url</b>'},
        timeout: {type: 'number', optional: true},
        verbose: {type: 'boolean'},
        cache: {type: 'boolean', optional: true},
        method: {type: 'enum', values: {GET: {description: 'GET'}, POST: {description: 'POST'}}},
        level: {type: 'enum', optional: true, values: {1: {}, 2: {}}},
        mode: {type: 'equal', value: 'fixed'},
        limit: {type: 'or', values: [{type: 'number'}, {type: 'null'}]},
        auth: {type: 'object', optional: true, items: {user: {type: 'string'}}},
        headers: {type: 'object2', key: {type: 'string'}, value: {type: 'string'}, optional: true},
        tags: {type: 'array', items: {type: 'string'}, optional: true}
    }
};

/**
 * VtsSchemaForm
 */
describe('VtsSchemaForm', (): void => {

    let log: jest.SpyInstance;

    beforeEach((): void => {
        log = jest.spyOn(console, 'log').mockImplementation((): void => {});
    });

    afterEach((): void => {
        log.mockRestore();
    });

    test('generates fields by type, descriptions as text, required marker', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {url: 'http://x', verbose: true, method: 'POST', level: 2, mode: 'fixed', limit: null, auth: {user: 'u'}}});
        const el = form.getElement();

        expect(el.find('[data-key]').length).toBe(12);
        expect(el.find('[data-key=url] .form-text').text()).toBe('Target <b>url</b>');
        expect(el.find('[data-key=url] b').length).toBe(0);
        expect(el.find('[data-key=url] label .text-danger').length).toBe(1);
        expect(el.find('[data-key=timeout] label .text-danger').length).toBe(0);
        expect(el.find('[data-key=timeout] input').attr('type')).toBe('number');
        expect(el.find('[data-key=verbose] input[type=checkbox]').length).toBe(1);
        expect(el.find('[data-key=method] select').length).toBe(1);
        expect(el.find('[data-key=auth] .bambooo-schema-nested [data-key=user] input').val()).toBe('u');
        expect(el.find('[data-key=tags] textarea').length).toBe(1);
        expect(el.find('[data-key=limit] input').attr('placeholder')).toBe('null');
    });

    test('reads typed values, keeps unknown keys, drops unset optionals', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {url: 'http://x', verbose: false, method: 'GET', level: 2, mode: 'fixed', limit: 5, extra: {a: 1}, tags: ['a']}});

        expect(form.getValue()).toEqual({
            url: 'http://x',
            verbose: false,
            method: 'GET',
            level: 2,
            mode: 'fixed',
            limit: 5,
            extra: {a: 1},
            auth: {user: ''},
            tags: ['a']
        });
    });

    test('invalid input throws with the path', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {url: 'x'}});
        const el = form.getElement();

        el.find('[data-key=timeout] input').val('abc');
        el.find('[data-key=tags] textarea').val('[1,');

        expect((): unknown => form.getValue()).toThrow(/tags: invalid JSON/u);
    });

    test('raw switch edits the whole value as JSON and back', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {url: 'x', verbose: true, method: 'GET', mode: 'fixed', limit: null}});
        const el = form.getElement();

        expect(form.setRaw(true)).toBe(true);
        expect(el.find('[data-key]').length).toBe(0);

        const area = el.find('textarea');

        expect(JSON.parse(`${area.val()}`).url).toBe('x');
        area.val(JSON.stringify({url: 'y', verbose: false, method: 'POST', mode: 'fixed', limit: 3}));
        expect(form.getValue().url).toBe('y');

        expect(form.setRaw(false)).toBe(true);
        expect(el.find('[data-key=url] input').val()).toBe('y');
        expect(form.getValue().method).toBe('POST');
    });

    test('raw switch refuses invalid input and shows the error', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {}});
        const el = form.getElement();

        form.setRaw(true);
        el.find('textarea').val('{bad');
        expect(form.setRaw(false)).toBe(false);
        expect(el.find('.alert-danger').text()).toContain('invalid JSON');
        expect(el.find('textarea').length).toBe(1);
    });

    test('without an object schema the value is JSON; empty schema has no fields', (): void => {
        const raw = new VtsSchemaForm({schema: {type: 'string'}, value: {a: 1}});

        expect(raw.getElement().find('textarea').length).toBe(1);
        expect(raw.getValue()).toEqual({a: 1});

        raw.getElement().find('textarea').val('[1]');
        expect((): unknown => raw.getValue()).toThrow(/object/u);

        const empty = new VtsSchemaForm({schema: {type: 'object', items: {}}, value: {keep: true}});

        expect(empty.getElement().text()).toContain('No parameters.');
        expect(empty.getValue()).toEqual({keep: true});
    });

    test('read-only and factory helpers', (): void => {
        const form = new VtsSchemaForm({schema: SCHEMA, value: {url: 'x'}, readOnly: true, rawSwitch: false});

        expect(form.getElement().find('[data-key=url] input').is('[disabled]')).toBe(true);
        expect(form.getElement().find('.form-switch').length).toBeLessThanOrEqual(1);
        expect(SchemaFieldFactory.isDescription({type: 'string'})).toBe(true);
        expect(SchemaFieldFactory.isDescription({a: {type: 'string'}})).toBe(false);
        expect(VtsSchemaForm.objectItems({type: 'array', items: {type: 'string'}})).toBeNull();
    });

});
