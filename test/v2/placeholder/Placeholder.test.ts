import {PlaceholderGroup, PlaceholderPickerDialog, PlaceholderEntry} from '../../../src/v2/Base/Content/Placeholder/PlaceholderPickerDialog';
import {PlaceholderInput} from '../../../src/v2/Base/Content/Placeholder/PlaceholderInput';
import {PlaceholderTextarea} from '../../../src/v2/Base/Content/Placeholder/PlaceholderTextarea';

const groups: PlaceholderGroup[] = [
    {
        key: 'customer',
        label: 'Customer',
        placeholders: [
            {key: 'customer_name', label: 'Name', example: 'John Doe'},
            {key: 'customer_email', label: 'Email', example: 'john@example.com'}
        ]
    },
    {
        key: 'order',
        label: 'Order',
        placeholders: [
            {key: 'order_id', label: 'ID', example: '4711'}
        ]
    }
];

/**
 * PlaceholderPickerDialog
 */
describe('PlaceholderPickerDialog', (): void => {

    afterEach((): void => {
        jQuery('body').find('.modal, .modal-backdrop').remove();
    });

    test('renders group + placeholder selects and previews the first entry', (): void => {
        const picker = new PlaceholderPickerDialog({groups});
        const el = picker.getElement();

        expect(el.find('select').length).toBe(2);
        expect(el.find('select').eq(0).find('option').length).toBe(2); // 2 groups
        expect(el.find('select').eq(1).find('option').length).toBe(2); // customer has 2
        expect(el.find('code').text()).toBe('{customer_name}');
        expect(el.find('.text-muted').text()).toContain('John Doe');
    });

    test('switching group repopulates placeholders + preview', (): void => {
        const picker = new PlaceholderPickerDialog({groups});
        const el = picker.getElement();

        el.find('select').eq(0).val('order').trigger('change');

        expect(el.find('select').eq(1).find('option').length).toBe(1);
        expect(el.find('code').text()).toBe('{order_id}');
    });

    test('showInsert + insert button fires onPick with the selected entry', (): void => {
        const picker = new PlaceholderPickerDialog({groups});
        let picked: PlaceholderEntry|null = null;

        picker.showInsert((entry): void => {
            picked = entry;
        });

        picker.getElement().find('.fa-plus').closest('button').trigger('click');

        expect(picked).not.toBeNull();
        expect((picked as unknown as PlaceholderEntry).key).toBe('customer_name');
    });

    test('showEdit preselects the key, shows remove, fires onRemove', (): void => {
        const picker = new PlaceholderPickerDialog({groups});
        let removed = false;

        picker.showEdit('order_id', (): void => {}, (): void => {
            removed = true;
        });

        const removeBtn = picker.getElement().find('.fa-trash-alt').closest('button');
        expect(removeBtn.css('display')).not.toBe('none'); // shown in edit mode (jsdom has no layout for :visible)
        expect(picker.getElement().find('code').text()).toBe('{order_id}');

        removeBtn.trigger('click');
        expect(removed).toBe(true);
    });

});

/**
 * PlaceholderInput
 */
describe('PlaceholderInput', (): void => {

    afterEach((): void => {
        jQuery('body').find('.modal, .modal-backdrop, .pi-host').remove();
    });

    test('inserts the {key} token at the caret via the picker', (): void => {
        const host = jQuery('<div class="pi-host"/>').appendTo('body');
        const input = new PlaceholderInput({groups});
        input.appendTo(host);

        // open the picker, then confirm the (preselected) first entry
        input.getElement().find('button').trigger('click');
        input.getPicker().getElement().find('.fa-plus').closest('button').trigger('click');

        expect(input.getValue()).toBe('{customer_name}');
    });

    test('setValue / getValue / readOnly delegate to the inner input', (): void => {
        const input = new PlaceholderInput({groups, value: 'hi'});
        expect(input.getValue()).toBe('hi');

        input.setValue('there');
        expect(input.getValue()).toBe('there');

        input.setReadOnly(true);
        expect(input.isReadOnly()).toBe(true);
    });

});

/**
 * PlaceholderTextarea
 */
describe('PlaceholderTextarea', (): void => {

    afterEach((): void => {
        jQuery('body').find('.modal, .modal-backdrop, .pt-host').remove();
    });

    test('inserts a token + updates the character counter thresholds', (): void => {
        const host = jQuery('<div class="pt-host"/>').appendTo('body');
        const ta = new PlaceholderTextarea({groups, charCount: true, charCountMax: 10});
        ta.appendTo(host);

        const counter = ta.getElement().find('.small');
        expect(counter.text()).toBe('0 / 10 characters');
        expect(counter.hasClass('text-muted')).toBe(true);

        ta.setValue('123456789012'); // 12 chars -> > 10, <= 20 -> warning
        expect(counter.hasClass('text-warning')).toBe(true);

        ta.setValue('a'.repeat(25)); // > 20 -> danger
        expect(counter.hasClass('text-danger')).toBe(true);

        // insert token via picker
        ta.setValue('');
        ta.getElement().find('button').trigger('click');
        ta.getPicker().getElement().find('.fa-plus').closest('button').trigger('click');
        expect(ta.getValue()).toBe('{customer_name}');
    });

});
