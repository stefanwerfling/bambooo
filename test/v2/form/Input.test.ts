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

    test('date type builds a native Bootstrap 5 date input', (): void => {
        const input = new Input({type: InputType.date});

        // Native <input type="date"> (tempusdominus is Bootstrap 4 only and
        // its dropdown does not open under Bootstrap 5).
        expect(input.getElement().is('input')).toBe(true);
        expect(input.getElement().attr('type')).toBe('date');
        expect(input.getElement().hasClass('form-control')).toBe(true);
    });

});
