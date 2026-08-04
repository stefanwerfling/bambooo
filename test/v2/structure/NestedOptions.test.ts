import {Card} from '../../../src/v2/Base/Content/Card/Card';
import {DescriptionList, DescriptionListType} from '../../../src/v2/Base/Content/Description/DescriptionList';
import {DescriptionListEntryType} from '../../../src/v2/Base/Content/Description/DescriptionListEntry';
import {NavTab} from '../../../src/v2/Base/Content/Tab/NavTab';
import {Table} from '../../../src/v2/Base/Content/Table/Table';
import {Td} from '../../../src/v2/Base/Content/Table/Td';
import {Th} from '../../../src/v2/Base/Content/Table/Th';
import {Tr} from '../../../src/v2/Base/Content/Table/Tr';

/**
 * Nested constructor options (declarative composition)
 */
describe('Nested constructor options', (): void => {

    test('Table fills thead/tbody from head/body slots', (): void => {
        const table = new Table({
            head: new Tr({children: [new Th({value: 'Name'}), new Th({value: 'Role'})]}),
            body: [
                new Tr({children: [new Td({value: 'Alice'}), new Td({value: 'Admin'})]}),
                new Tr({children: [new Td({value: 'Bob'}), new Td({value: 'User'})]})
            ]
        });

        expect(table.getThead().find('tr th').length).toBe(2);
        expect(table.getTbody().find('tr').length).toBe(2);
        expect(table.getTbody().find('tr').first().find('td').length).toBe(2);
        expect(table.getThead().text()).toContain('Name');
        expect(table.getTbody().text()).toContain('Alice');
    });

    test('Card fills the body from the body slot', (): void => {
        const card = new Card({
            title: 'Users',
            body: ['hello', new Table({body: new Tr({children: [new Td({value: 'x'})]})})]
        });

        expect(card.getBodyElement().text()).toContain('hello');
        expect(card.getBodyElement().find('table').length).toBe(1);
    });

    test('NavTab builds tabs from the tabs slot', (): void => {
        const nav = new NavTab({
            tabs: [
                {title: 'A', content: 'Content A'},
                {title: 'B', content: 'Content B'}
            ]
        });

        expect(nav.getElement().find('.nav-link').length).toBe(2);
        expect(nav.getElement().find('.tab-pane').length).toBe(2);
        expect(nav.getElement().find('.tab-pane.active').text()).toBe('Content A');
    });

    test('DescriptionList builds entries from the entries slot', (): void => {
        const list = new DescriptionList({
            type: DescriptionListType.horizontal,
            entries: [
                {label: 'Status', type: DescriptionListEntryType.col_4_8, content: 'Active'}
            ]
        });

        expect(list.getElement().children('dt.col-sm-4').length).toBe(1);
        expect(list.getElement().children('dd.col-sm-8').length).toBe(1);
        expect(list.getElement().find('dt').text()).toBe('Status');
        expect(list.getElement().find('dd').text()).toContain('Active');
    });

});
