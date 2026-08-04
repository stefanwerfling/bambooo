import {BlockButton, BlockButtonType} from '../../../src/v2/Base/Content/Form/BlockButton';
import {ButtonMenu} from '../../../src/v2/Base/Content/Form/ButtonMenu';
import {FormGroupButton} from '../../../src/v2/Base/Content/Form/FormGroupButton';
import {Multiple} from '../../../src/v2/Base/Content/Form/Multiple';
import {RadioInput} from '../../../src/v2/Base/Content/Form/RadioInput';
import {SwitchTimer} from '../../../src/v2/Base/Content/Form/SwitchTimer';

/**
 * BlockButton
 */
describe('BlockButton', (): void => {

    test('default is a full-width button (Bootstrap 5 w-100)', (): void => {
        const btn = new BlockButton();

        expect(btn.getElement().is('button')).toBe(true);
        expect(btn.getElement().hasClass('btn')).toBe(true);
        expect(btn.getElement().hasClass('w-100')).toBe(true);
        expect(btn.getElement().hasClass('btn-default')).toBe(true);
    });

    test('tool type + click handler', (): void => {
        const onClick = jest.fn();
        const btn = new BlockButton({blockType: BlockButtonType.BlockTool});

        expect(btn.getElement().hasClass('btn-tool')).toBe(true);

        btn.setOnClickFn(onClick);
        btn.getElement().trigger('click');
        expect(onClick).toHaveBeenCalledTimes(1);
    });

});

/**
 * FormGroupButton
 */
describe('FormGroupButton', (): void => {

    test('renders an input-group with a clickable input-group-text', (): void => {
        const fgb = new FormGroupButton();

        expect(fgb.getElement().hasClass('input-group')).toBe(true);
        expect(fgb.getButtonElement().hasClass('input-group-text')).toBe(true);
        expect(fgb.getElement().find('.input-group-append').length).toBe(0);

        const onClick = jest.fn();
        fgb.setOnClickFn(onClick);
        fgb.getButtonElement().trigger('click');
        expect(onClick).toHaveBeenCalledTimes(1);
    });

});

/**
 * RadioInput
 */
describe('RadioInput', (): void => {

    test('renders radio + text input in one input-group', (): void => {
        const ri = new RadioInput({
            radioName: 'r',
            radioValue: 'v',
            nameInput: 'n',
            inputValue: 'hello',
            checked: true
        });

        expect(ri.getElement().hasClass('input-group')).toBe(true);
        expect(ri.getElement().find('.input-group-prepend').length).toBe(0);
        expect(ri.getElement().find('.input-group-text input[type="radio"]').length).toBe(1);
        expect(ri.getElement().find('input.form-control').length).toBe(1);
        expect(ri.isChecked()).toBe(true);
        expect(ri.getInputValue()).toBe('hello');

        ri.setInputValue('world');
        expect(ri.getInputValue()).toBe('world');

        ri.setReadOnly(true);
        expect(ri.isReadOnly()).toBe(true);
    });

});

/**
 * ButtonMenu
 */
describe('ButtonMenu', (): void => {

    test('renders a btn-group dropdown and adds items/divider', (): void => {
        const menu = new ButtonMenu({title: 'Actions', positionRight: true});

        expect(menu.getElement().hasClass('btn-group')).toBe(true);
        expect(menu.getButtonElement().hasClass('dropdown-toggle')).toBe(true);
        expect(menu.getButtonElement().attr('data-bs-toggle')).toBe('dropdown');
        expect(menu.getElement().find('.dropdown-menu.dropdown-menu-end').length).toBe(1);

        let clicked = false;
        menu.addMenuItem('Edit', (): void => {
            clicked = true;
        });
        menu.addDivider();

        expect(menu.getElement().find('.dropdown-item').length).toBe(1);
        expect(menu.getElement().find('.dropdown-divider').length).toBe(1);

        menu.getElement().find('.dropdown-item').trigger('click');
        expect(clicked).toBe(true);
    });

});

/**
 * SwitchTimer
 */
describe('SwitchTimer', (): void => {

    test('counts down on the label when enabled', (): void => {
        jest.useFakeTimers();

        try {
            const timer = new SwitchTimer({label: 'Reload', timeoutSec: 5});

            expect(timer.getElement().hasClass('form-switch')).toBe(true);

            timer.setEnable(true);
            jest.advanceTimersByTime(1000);

            expect(timer.getElement().find('label').text()).toBe('Reload 4s');

            timer.setEnable(false);
        } finally {
            jest.useRealTimers();
        }
    });

});

/**
 * Multiple
 */
describe('Multiple', (): void => {

    test('renders a multi select and reports values', (): void => {
        const multi = new Multiple();

        expect(multi.getElement().is('select')).toBe(true);
        expect(multi.getElement().hasClass('select2bs4')).toBe(true);
        expect(multi.getElement().attr('multiple')).toBe('multiple');
        expect(multi.getValue()).toEqual([]);

        multi.setReadOnly(true);
        expect(multi.isReadOnly()).toBe(true);
    });

});
