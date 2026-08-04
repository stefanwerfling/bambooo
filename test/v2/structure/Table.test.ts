import {Table} from '../../../src/v2/Base/Content/Table/Table';
import {Td} from '../../../src/v2/Base/Content/Table/Td';
import {Th} from '../../../src/v2/Base/Content/Table/Th';
import {Tr} from '../../../src/v2/Base/Content/Table/Tr';

/**
 * Table family
 */
describe('Table', (): void => {

    test('renders a table with thead and tbody, hover + nowrap by default', (): void => {
        const table = new Table();

        expect(table.getElement().is('table')).toBe(true);
        expect(table.getElement().hasClass('table')).toBe(true);
        expect(table.getElement().hasClass('table-hover')).toBe(true);
        expect(table.getElement().hasClass('text-nowrap')).toBe(true);
        expect(table.getElement().children('thead').length).toBe(1);
        expect(table.getElement().children('tbody').length).toBe(1);
    });

    test('striped option adds the class', (): void => {
        const table = new Table({striped: true});

        expect(table.getElement().hasClass('table-striped')).toBe(true);
    });

    test('Tr / Td build a row with colspan and value', (): void => {
        const table = new Table();
        const tr = new Tr();
        tr.appendTo(table.getTbody());

        const td = new Td({value: 'Cell', colspan: 2});
        td.appendTo(tr);

        expect(tr.getElement().is('tr')).toBe(true);
        expect(td.getElement().is('td')).toBe(true);
        expect(td.getElement().attr('colspan')).toBe('2');
        expect(td.getElement().text()).toContain('Cell');
        expect(table.getTbody().find('tr td').length).toBe(1);
    });

    test('Th applies width', (): void => {
        const th = new Th({value: 'Head', width: '50px'});

        expect(th.getElement().is('th')).toBe(true);
        expect(th.getElement().text()).toContain('Head');
        expect((th.getElement().attr('style') ?? '')).toContain('width');
    });

});
