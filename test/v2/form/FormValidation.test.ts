import {FileInput} from '../../../src/v2/Base/Content/Form/FileInput';
import {FormGroup} from '../../../src/v2/Base/Content/Form/FormGroup';
import {Input, InputType} from '../../../src/v2/Base/Content/Form/Input';
import {Textarea} from '../../../src/v2/Base/Content/Form/Textarea';

/**
 * Field validation (FormGroup), onChange (Input, Textarea), FileInput
 */
describe('FormGroup validation', (): void => {

    test('setError marks the control invalid and shows the message as text', (): void => {
        const group = new FormGroup({label: 'Name', required: true, help: 'Your name'});
        const input = new Input({type: InputType.text});

        input.appendTo(group);
        group.setError('<b>Required</b>');

        expect(input.getElement().hasClass('is-invalid')).toBe(true);
        expect(group.getElement().find('.invalid-feedback').text()).toBe('<b>Required</b>');
        expect(group.getElement().find('.invalid-feedback b').length).toBe(0);
        expect(group.getError()).toBe('<b>Required</b>');
        expect(group.isRequired()).toBe(true);
        expect(group.getLabelElement().text()).toBe('Name*');
        expect(group.getElement().find('.form-text').text()).toBe('Your name');

        group.clearError();

        expect(input.getElement().hasClass('is-invalid')).toBe(false);
        expect(group.getElement().find('.invalid-feedback').length).toBe(0);
        expect(group.getError()).toBeNull();
    });

    test('required marker survives setLabel and can be removed', (): void => {
        const group = new FormGroup({label: 'A', required: true});

        group.setLabel('B');
        expect(group.getLabelElement().text()).toBe('B*');

        group.setRequired(false);
        expect(group.getLabelElement().text()).toBe('B');
    });

});

describe('onChange', (): void => {

    test('Input and Textarea call the change callback on input', (): void => {
        const seen: string[] = [];
        const input = new Input({type: InputType.text, change: (v: string): void => {
            seen.push(`i:${v}`);
        }});
        const textarea = new Textarea({change: (v: string): void => {
            seen.push(`t:${v}`);
        }});

        input.getInputElement().val('a').trigger('input');
        textarea.getElement().val('b').trigger('input');
        input.setChangeFn(null);
        input.getInputElement().val('c').trigger('input');

        expect(seen).toEqual(['i:a', 't:b']);
    });

});

describe('FileInput', (): void => {

    test('checks count, type and size', (): void => {
        const file = new FileInput({accept: 'image/*,.pdf', multiple: true, maxSize: 10, maxFiles: 2});
        const png = new File(['x'], 'a.png', {type: 'image/png'});
        const pdf = new File(['x'], 'b.PDF', {type: 'application/pdf'});
        const big = new File(['x'.repeat(20)], 'c.png', {type: 'image/png'});
        const exe = new File(['x'], 'd.exe', {type: 'application/x-msdownload'});

        expect(file.getElement().attr('type')).toBe('file');
        expect(file.getElement().attr('accept')).toBe('image/*,.pdf');
        expect(file.getElement().attr('multiple')).toBe('multiple');
        expect(file.getFiles()).toEqual([]);
        expect(file.validate([png, pdf])).toBeNull();
        expect(file.validate([png, pdf, png])).toBe('At most 2 files');
        expect(file.validate([big])).toBe('File too large: c.png');
        expect(file.validate([exe])).toBe('File type not allowed: d.exe');

        file.setReadOnly(true);
        expect(file.isReadOnly()).toBe(true);
    });

});
