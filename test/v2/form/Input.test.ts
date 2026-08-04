import {Input, InputType} from '../../../src/v2/Base/Content/Form/Input';

/**
 * Input
 */
describe('Input', (): void => {

    test('text type renders an input with the form-control classes', (): void => {
        const input = new Input({type: InputType.text});

        expect(input.getElement().is('input')).toBe(true);
        expect(input.getElement().attr('type')).toBe('text');
        expect(input.getElement().hasClass('form-control')).toBe(true);
        expect(input.getElement().hasClass('form-control-border')).toBe(true);
    });

    test('sets and returns the value', (): void => {
        const input = new Input({type: InputType.text, value: 'abc'});

        expect(input.getValue()).toBe('abc');

        input.setValue('xyz');

        expect(input.getValue()).toBe('xyz');
    });

    test('numeric value helpers', (): void => {
        const input = new Input({type: InputType.number});

        input.setValueNum(42);

        expect(input.getValue()).toBe('42');
        expect(input.getValueNum()).toBe(42);

        input.setValue('');

        expect(input.getValueNum()).toBe(0);
    });

    test('read-only toggles the disabled attribute', (): void => {
        const input = new Input({type: InputType.text});

        expect(input.isReadOnly()).toBe(false);

        input.setReadOnly(true);

        expect(input.isReadOnly()).toBe(true);

        input.setReadOnly(false);

        expect(input.isReadOnly()).toBe(false);
    });

    test('applies the placeholder', (): void => {
        const input = new Input({type: InputType.text, placeholder: 'Name'});

        expect(input.getElement().attr('placeholder')).toBe('Name');
    });

    test('date type builds an input-group wrapper with an inner input and icon', (): void => {
        const input = new Input({type: InputType.date});

        expect(input.getElement().is('div')).toBe(true);
        expect(input.getElement().hasClass('input-group')).toBe(true);
        expect(input.getElement().hasClass('date')).toBe(true);
        expect(input.getElement().find('input.datetimepicker-input').length).toBe(1);
        // Bootstrap 5: no `.input-group-append` wrapper; input-group-text is a direct child.
        expect(input.getElement().find('.input-group-append').length).toBe(0);
        expect(input.getElement().children('.input-group-text').length).toBe(1);
        expect(input.getElement().find('.input-group-text i').length).toBe(1);
    });

});
