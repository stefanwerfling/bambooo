import {FormFieldSpec, FormFieldSpecType, FormRenderer} from '../../../src/v2/Base/Content/Form/FormRenderer';

const FIELDS: FormFieldSpec[] = [
    {key: 'info', type: FormFieldSpecType.info, label: 'Note', default: 'Please check <b>this</b>'},
    {key: 'total', type: FormFieldSpecType.number, label: 'Total', readOnly: true, default: 120},
    {key: 'comment', type: FormFieldSpecType.textarea, label: 'Comment', required: true, max: 10},
    {key: 'urgent', type: FormFieldSpecType.boolean, label: 'Urgent'},
    {key: 'reason', type: FormFieldSpecType.select, label: 'Reason', required: true, visibleIf: {key: 'urgent', equals: true}, options: [{value: 'customer', label: 'Customer'}, {value: 'stock', label: 'Stock'}]},
    {key: 'order.due', type: FormFieldSpecType.date, label: 'Due'},
    {key: 'tags', type: 'multiselect', label: 'Tags', options: [{value: 'a', label: 'A'}, {value: 'b', label: 'B'}]}
];

/**
 * FormRenderer
 */
describe('FormRenderer', (): void => {

    let log: jest.SpyInstance;

    beforeEach((): void => {
        // Multiple logs a missing select2 plugin under jsdom
        log = jest.spyOn(console, 'log').mockImplementation((): void => {});
    });

    afterEach((): void => {
        log.mockRestore();
    });

    test('renders one group per field, labels as text, defaults and read-only', (): void => {
        const form = new FormRenderer({fields: FIELDS});
        const el = form.getElement();

        expect(el.find('[data-key]').length).toBe(7);
        expect(el.find('[data-key=info]').text()).toContain('Please check <b>this</b>');
        expect(el.find('[data-key=info] b').length).toBe(0);
        expect(el.find('[data-key=total] input').val()).toBe('120');
        expect(el.find('[data-key=total] input').is('[disabled]')).toBe(true);
        expect(form.getGroup('comment')?.isRequired()).toBe(true);
        expect(el.find('[data-key=reason]').hasClass('d-none')).toBe(true);
    });

    test('returns typed, nested values of the visible fields', (): void => {
        const form = new FormRenderer({fields: FIELDS});

        form.setValues({total: 5, comment: 'ok', urgent: false, reason: 'stock', order: {due: Date.parse('2026-12-30T00:00:00Z')}, tags: ['b']});

        expect(form.getValues()).toEqual({total: 120, comment: 'ok', urgent: false, order: {due: Date.parse('2026-12-30T00:00:00Z')}, tags: ['b']});

        form.setValues({urgent: true});

        expect(form.getElement().find('[data-key=reason]').hasClass('d-none')).toBe(false);
        expect(form.getValues().reason).toBe('stock');
    });

    test('shows conditional fields on change and reports changes', (): void => {
        const changes: string[] = [];
        const form = new FormRenderer({fields: FIELDS, change: (_values: Record<string, unknown>, key: string): void => {
            changes.push(key);
        }});

        form.getElement().find('[data-key=urgent] input').prop('checked', true).trigger('change');

        expect(changes).toEqual(['urgent']);
        expect(form.getElement().find('[data-key=reason]').hasClass('d-none')).toBe(false);
    });

    test('validates visible fields and shows field and form errors', (): void => {
        const form = new FormRenderer({fields: FIELDS});

        expect(form.validate()).toEqual([{key: 'comment', message: 'Required'}]);
        expect(form.getGroup('comment')?.getError()).toBe('Required');

        form.setValues({comment: 'much too long', urgent: true});

        expect(form.validate()).toEqual([
            {key: 'comment', message: 'At most 10 characters'},
            {key: 'reason', message: 'Required'}
        ]);

        form.setErrors([{key: '', message: 'Task was taken by someone else'}, {key: 'total', message: 'Changed'}]);

        expect(form.getElement().find('.alert-danger').text()).toBe('Task was taken by someone else');
        expect(form.getGroup('total')?.getError()).toBe('Changed');
        expect(form.getGroup('comment')?.getError()).toBeNull();

        form.clearErrors();

        expect(form.getElement().find('.alert-danger').is(':visible')).toBe(false);
    });

    test('read-only form and path helpers', (): void => {
        const form = new FormRenderer({fields: FIELDS, readOnly: true});

        expect(form.getElement().find('[data-key=comment] textarea').is('[disabled]')).toBe(true);

        form.setReadOnly(false);

        expect(form.getElement().find('[data-key=comment] textarea').is('[disabled]')).toBe(false);
        expect(form.getElement().find('[data-key=total] input').is('[disabled]')).toBe(true);

        const data: Record<string, unknown> = {};

        FormRenderer.setPath(data, 'a.b', 1);
        FormRenderer.setPath(data, '__proto__.x', 1);

        expect(data).toEqual({a: {b: 1}});
        expect(FormRenderer.getPath(data, 'a.b')).toBe(1);
        expect(FormRenderer.getPath(data, 'a.toString')).toBeUndefined();
        expect(FormRenderer.toDateInput('2026-12-30T10:00:00Z')).toBe('2026-12-30');
        expect(FormRenderer.toDateInput('nope')).toBe('');
    });

});
