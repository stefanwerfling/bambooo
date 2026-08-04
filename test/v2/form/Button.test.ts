import {ButtonClass} from '../../../src/v2/Base/Content/Button/ButtonClass';
import {ButtonDefault} from '../../../src/v2/Base/Content/Button/ButtonDefault';
import {Button, ButtonType} from '../../../src/v2/Base/Content/Form/Button';

/**
 * Button
 */
describe('Button', (): void => {

    test('default type renders a button with the btn + class', (): void => {
        const button = new Button();

        expect(button.getElement().is('button')).toBe(true);
        expect(button.getElement().hasClass('btn')).toBe(true);
        expect(button.getElement().hasClass('btn-default')).toBe(true);
    });

    test('borderless type renders an anchor', (): void => {
        const button = new Button({type: ButtonType.borderless});

        expect(button.getElement().is('a')).toBe(true);
        expect(button.getElement().hasClass('text-muted')).toBe(true);
    });

    test('applies the requested button class', (): void => {
        const button = new Button({btnClass: ButtonClass.danger});

        expect(button.getElement().hasClass('btn-danger')).toBe(true);
    });

    test('fires the click handler when enabled', (): void => {
        const onClick = jest.fn();
        const button = new Button({click: onClick});

        button.getElement().trigger('click');

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('setDisabled adds the disabled class and blocks the click', (): void => {
        const onClick = jest.fn();
        const button = new Button({click: onClick});

        button.setDisabled(true);

        expect(button.getElement().hasClass('disabled')).toBe(true);

        button.getElement().trigger('click');

        expect(onClick).not.toHaveBeenCalled();

        button.setDisabled(false);
        button.getElement().trigger('click');

        expect(onClick).toHaveBeenCalledTimes(1);
    });

});

/**
 * ButtonDefault
 */
describe('ButtonDefault', (): void => {

    test('renders title and icon', (): void => {
        const button = new ButtonDefault({
            title: 'Save',
            icon: 'fa-save',
            btnClass: ButtonClass.primary
        });

        expect(button.getElement().hasClass('btn-primary')).toBe(true);
        expect(button.getElement().hasClass('btn-sm')).toBe(true);
        expect(button.getElement().find('i.fas.fa-save').length).toBe(1);
        expect(button.getElement().text()).toContain('Save');
    });

    test('setBtnClass swaps the class', (): void => {
        const button = new ButtonDefault({
            title: 'x',
            btnClass: ButtonClass.primary
        });

        button.setBtnClass(ButtonClass.danger);

        expect(button.getElement().hasClass('btn-primary')).toBe(false);
        expect(button.getElement().hasClass('btn-danger')).toBe(true);
    });

    test('setValue updates title without losing the icon', (): void => {
        const button = new ButtonDefault({title: 'Old', icon: 'fa-edit'});

        button.setValue('New');

        expect(button.getElement().text()).toContain('New');
        expect(button.getElement().find('i.fa-edit').length).toBe(1);
    });

});
