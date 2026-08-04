import {Switch} from '../../../src/v2/Base/Content/Form/Switch';

/**
 * Switch
 */
describe('Switch', (): void => {

    test('renders Bootstrap 5 switch markup', (): void => {
        const sw = new Switch({label: 'Active'});

        expect(sw.getElement().hasClass('form-check')).toBe(true);
        expect(sw.getElement().hasClass('form-switch')).toBe(true);

        const input = sw.getElement().find('input.form-check-input');

        expect(input.length).toBe(1);
        expect(input.attr('type')).toBe('checkbox');
        expect(input.attr('role')).toBe('switch');
    });

    test('label is linked to the input via matching id/for', (): void => {
        const sw = new Switch({label: 'Active'});
        const id = sw.getElement().find('input').attr('id');
        const forAttr = sw.getElement().find('label').attr('for');

        expect(id).toBeTruthy();
        expect(forAttr).toBe(id);
        expect(sw.getElement().find('label').text()).toBe('Active');
    });

    test('setEnable / isEnable toggle the checked state', (): void => {
        const sw = new Switch();

        expect(sw.isEnable()).toBe(false);

        sw.setEnable(true);

        expect(sw.isEnable()).toBe(true);
    });

    test('change handler fires with the new value', (): void => {
        const values: boolean[] = [];
        const sw = new Switch({change: (v: boolean): void => {
            values.push(v);
        }});

        sw.setEnable(true);

        expect(values).toContain(true);
    });

    test('read-only toggles the disabled attribute', (): void => {
        const sw = new Switch();

        expect(sw.isReadOnly()).toBe(false);

        sw.setReadOnly(true);

        expect(sw.isReadOnly()).toBe(true);
    });

});
