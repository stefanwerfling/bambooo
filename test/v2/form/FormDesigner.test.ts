import {FormDesigner} from '../../../src/v2/Base/Content/Form/FormDesigner';
import {FormFieldSpec, FormFieldSpecType} from '../../../src/v2/Base/Content/Form/FormRenderer';

const FIELDS: FormFieldSpec[] = [
    {key: 'comment', type: FormFieldSpecType.textarea, label: 'Comment', required: true, max: 200},
    {key: 'urgent', type: FormFieldSpecType.boolean, label: 'Urgent'},
    {key: 'reason', type: FormFieldSpecType.select, label: 'Reason', visibleIf: {key: 'urgent', equals: true}, options: [{value: 'a', label: 'A'}]}
];

/**
 * FormDesigner
 */
describe('FormDesigner', (): void => {

    let log: jest.SpyInstance;

    beforeEach((): void => {
        log = jest.spyOn(console, 'log').mockImplementation((): void => {});
    });

    afterEach((): void => {
        log.mockRestore();
    });

    test('lists the fields, selects the first and renders the preview', (): void => {
        const designer = new FormDesigner({fields: FIELDS});
        const el = designer.getElement();

        expect(el.find('.bambooo-form-designer-list [data-index]').length).toBe(3);
        expect(designer.getSelected()).toBe(0);
        expect(el.find('.bambooo-form-designer-list .active').text()).toContain('Comment');
        expect(el.find('.bambooo-form-designer-editor [data-prop=key]').val()).toBe('comment');
        expect(designer.getPreview()?.getElement().find('[data-key]').length).toBe(3);
        expect(designer.validate()).toEqual([]);
    });

    test('copies in and out, keeps unknown properties', (): void => {
        const input: FormFieldSpec[] = [{key: 'a', type: 'text', label: 'A', custom: 1} as unknown as FormFieldSpec];
        const designer = new FormDesigner({fields: input, preview: false});
        const out = designer.getFields();

        expect(out[0]).toEqual(input[0]);
        out[0]!.label = 'changed';
        expect(designer.getFields()[0]!.label).toBe('A');
        expect(designer.getPreview()).toBeNull();
    });

    test('add, move, remove fire change with the field list', (): void => {
        const changes: FormFieldSpec[][] = [];
        const designer = new FormDesigner({fields: FIELDS, change: (fields): void => {
            changes.push(fields);
        }});

        const added = designer.addField('number');

        expect(added.key).toBe('field4');
        expect(designer.getSelected()).toBe(3);
        expect(changes.at(-1)?.length).toBe(4);

        designer.moveField(3, -1);
        expect(designer.getFields().map((f) => f.key)).toEqual(['comment', 'urgent', 'field4', 'reason']);
        expect(designer.getSelected()).toBe(2);

        designer.removeField(0);
        expect(designer.getFields().map((f) => f.key)).toEqual(['urgent', 'field4', 'reason']);
        expect(changes.length).toBe(3);

        const select = designer.addField('select');

        expect(select.options?.length).toBe(2);
    });

    test('editing a property in the editor updates spec and preview', (): void => {
        const designer = new FormDesigner({fields: FIELDS});
        const el = designer.getElement();

        el.find('.bambooo-form-designer-editor [data-prop=label]').val('Your comment').trigger('input');
        expect(designer.getFields()[0]!.label).toBe('Your comment');
        expect(designer.getPreview()?.getElement().find('[data-key=comment] label').first().text()).toContain('Your comment');

        el.find('.bambooo-form-designer-editor [data-prop=max]').val('').trigger('input');
        expect(designer.getFields()[0]!.max).toBeUndefined();

        el.find('.bambooo-form-designer-editor [data-prop=required]').prop('checked', false).trigger('change');
        expect(designer.getFields()[0]!.required).toBeUndefined();
    });

    test('a type change drops properties the new type has not', (): void => {
        const designer = new FormDesigner({fields: [{key: 'n', type: 'text', label: 'N', pattern: '^a$', placeholder: 'x', default: 'a', max: 3}]});

        designer.setProp(0, 'type', 'boolean');

        const field = designer.getFields()[0]!;

        expect(field.type).toBe('boolean');
        expect(field.pattern).toBeUndefined();
        expect(field.placeholder).toBeUndefined();
        expect(field.default).toBeUndefined();
        expect(field.max).toBeUndefined();

        designer.setProp(0, 'type', 'multiselect');
        expect(designer.getFields()[0]!.options?.length).toBe(1);
    });

    test('condition editor offers earlier fields only and parses the value', (): void => {
        const designer = new FormDesigner({fields: FIELDS});
        const el = designer.getElement();

        designer.select(2);

        const key = el.find('[data-prop="visibleIf.key"]');

        expect(key.find('option').map((_i, o) => jQuery(o).val()).get()).toEqual(['', 'comment', 'urgent']);
        expect(key.val()).toBe('urgent');
        expect(el.find('[data-prop="visibleIf.equals"]').val()).toBe('true');

        el.find('[data-prop="visibleIf.equals"]').val('yes').trigger('input');
        expect(designer.getFields()[2]!.visibleIf).toEqual({key: 'urgent', equals: 'yes'});

        key.val('').trigger('change');
        expect(designer.getFields()[2]!.visibleIf).toBeUndefined();
    });

    test('options editor', (): void => {
        const designer = new FormDesigner({fields: FIELDS});
        const el = designer.getElement();

        designer.select(2);
        el.find('.bambooo-form-designer-editor button:contains(Option)').trigger('click');
        expect(designer.getFields()[2]!.options).toEqual([{value: 'a', label: 'A'}, {value: 'option2', label: 'Option 2'}]);

        el.find('[data-option]').eq(1).find('input').eq(1).val('Second').trigger('input');
        expect(designer.getFields()[2]!.options?.[1]?.label).toBe('Second');
    });

    test('check reports problems', (): void => {
        const problems = FormDesigner.check([
            {key: 'a', type: 'text', label: 'A', min: 5, max: 2, pattern: '('},
            {key: 'a', type: 'select', label: ''},
            {key: '1bad', type: 'text', label: 'B', visibleIf: {key: 'later', equals: 1}},
            {key: 'later', type: 'multiselect', label: 'L', options: [{value: 'x', label: 'X'}, {value: 'x', label: 'Y'}, {value: '', label: 'Z'}]}
        ]);
        const messages = problems.map((p) => `${p.index}:${p.message}`);

        expect(messages).toEqual([
            '0:min is greater than max',
            '0:the pattern is not a valid regular expression',
            '1:the key "a" is used twice',
            '1:the label is empty',
            '1:a select needs options',
            '2:"1bad" is not a valid key (letters, digits, _, -, dotted paths)',
            '2:the condition needs an earlier field "later"',
            '3:the option "x" is used twice',
            '3:an option has an empty value'
        ]);
    });

    test('problems are shown, read-only hides the tools', (): void => {
        const designer = new FormDesigner({fields: [{key: 'a', type: 'select', label: 'A'}]});
        const el = designer.getElement();

        expect(el.find('.alert-warning').text()).toContain('a select needs options');
        expect(el.find('.bambooo-form-designer-list button').length).toBe(3);

        designer.setReadOnly(true);
        expect(el.find('.bambooo-form-designer-list button').length).toBe(0);
        expect(el.find('.bambooo-form-designer-editor [data-prop=key]').prop('readonly')).toBe(true);
    });

    test('parseValue', (): void => {
        expect(FormDesigner.parseValue('true')).toBe(true);
        expect(FormDesigner.parseValue('3')).toBe(3);
        expect(FormDesigner.parseValue('yes')).toBe('yes');
        expect(FormDesigner.parseValue('"x"')).toBe('x');
        expect(FormDesigner.parseValue(' ')).toBe('');
    });

});
