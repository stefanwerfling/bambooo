import {ArrowSimple, ArrowSimpleDirection} from '../../../src/v2/Base/Content/Arrow/ArrowSimple';
import {Badge} from '../../../src/v2/Base/Content/Badge/Badge';
import {InfoBox, InfoBoxBg} from '../../../src/v2/Base/Content/Box/InfoBox';
import {SmallBox, SmallBoxBg} from '../../../src/v2/Base/Content/Box/SmallBox';
import {ButtonBorderless} from '../../../src/v2/Base/Content/Button/ButtonBorderless';
import {ButtonGroup} from '../../../src/v2/Base/Content/Button/ButtonGroup';
import {SortingColumn, SortOrder} from '../../../src/v2/Base/Content/Sorting/SortingColumn';

/**
 * ArrowSimple
 */
describe('ArrowSimple', (): void => {

    test('renders a CSS triangle via borders', (): void => {
        const arrow = new ArrowSimple({direction: ArrowSimpleDirection.up, color: 'red', sizePx: 20});
        const style = (arrow.getElement().attr('style') ?? '').toLowerCase();

        expect(arrow.getElement().is('div')).toBe(true);
        expect(style).toContain('border-bottom');
        expect(style).toContain('20px');
    });

});

/**
 * InfoBox
 */
describe('InfoBox', (): void => {

    test('renders info-box with background and lazy content/number', (): void => {
        const box = new InfoBox({bg: InfoBoxBg.info});

        expect(box.getElement().hasClass('info-box')).toBe(true);
        expect(box.getElement().hasClass('bg-info')).toBe(true);

        box.getTextElement().text('Label');
        box.getNumberElement().text('42');

        expect(box.getElement().find('.info-box-content .info-box-text').text()).toBe('Label');
        expect(box.getElement().find('.info-box-content .info-box-number').text()).toBe('42');
    });

});

/**
 * SmallBox
 */
describe('SmallBox', (): void => {

    test('renders small-box, swaps background, sets texts', (): void => {
        const box = new SmallBox();

        expect(box.getElement().hasClass('small-box')).toBe(true);
        expect(box.getElement().hasClass('bg-info')).toBe(true);

        box.setBoxBg(SmallBoxBg.danger);
        expect(box.getElement().hasClass('bg-danger')).toBe(true);
        expect(box.getElement().hasClass('bg-info')).toBe(false);
        expect(box.getBoxBg()).toBe(SmallBoxBg.danger);

        box.setH3Text('123');
        box.setText('Orders');
        expect(box.getElement().find('.inner h3').text()).toBe('123');
        expect(box.getElement().find('.inner p').text()).toBe('Orders');
    });

});

/**
 * ButtonBorderless
 */
describe('ButtonBorderless', (): void => {

    test('renders an anchor with icon + title and fires click', (): void => {
        const onClick = jest.fn();
        const btn = new ButtonBorderless({title: 'Edit', icon: 'fa-edit', click: onClick});

        expect(btn.getElement().is('a')).toBe(true);
        expect(btn.getElement().hasClass('text-muted')).toBe(true);
        expect(btn.getElement().find('i.fa-edit').length).toBe(1);
        expect(btn.getElement().text()).toContain('Edit');

        btn.getElement().trigger('click');
        expect(onClick).toHaveBeenCalledTimes(1);

        btn.setClickEnable(false);
        btn.getElement().trigger('click');
        expect(onClick).toHaveBeenCalledTimes(1);
    });

});

/**
 * ButtonGroup
 */
describe('ButtonGroup', (): void => {

    test('renders a btn-group', (): void => {
        const group = new ButtonGroup({addClass: 'float-right'});

        expect(group.getElement().hasClass('btn-group')).toBe(true);
        expect(group.getElement().hasClass('float-right')).toBe(true);
    });

});

/**
 * SortingColumn
 */
describe('SortingColumn', (): void => {

    test('cycles NONE -> ASC -> DESC -> NONE and swaps classes', (): void => {
        const col = new Badge();

        let order = SortingColumn.initSort(col);
        expect(order).toBe(SortOrder.NONE);
        expect(col.getElement().hasClass('bambooo_sorting')).toBe(true);

        order = SortingColumn.changeSort(col, order);
        expect(order).toBe(SortOrder.ASC);
        expect(col.getElement().hasClass('bambooo_sorting_asc')).toBe(true);

        order = SortingColumn.changeSort(col, order);
        expect(order).toBe(SortOrder.DESC);
        expect(col.getElement().hasClass('bambooo_sorting_desc')).toBe(true);
        expect(col.getElement().hasClass('bambooo_sorting_asc')).toBe(false);

        order = SortingColumn.changeSort(col, order);
        expect(order).toBe(SortOrder.NONE);
        expect(col.getElement().hasClass('bambooo_sorting_desc')).toBe(false);
    });

});
