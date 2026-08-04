import {CrudTable} from '../../../src/v2/Base/Content/Crud/CrudTable';
import {EntityEditModal} from '../../../src/v2/Base/Content/Crud/EntityEditModal';

/**
 * A test entry / save-request pair
 */
type Entry = {id: number; name: string};
type SaveReq = {id: number; name: string};

/**
 * A concrete EntityEditModal for the tests
 */
class NameModal extends EntityEditModal<Entry, SaveReq> {

    public input: JQuery = jQuery('<input type="text">');

    public constructor() {
        super({id: 'namemodal'});

        this.input.appendTo(this.getBodyCard());
    }

    public fromEntry(entry: Entry): void {
        this.setEntityId(entry.id);
        this.input.val(entry.name);
    }

    public toSaveRequest(): SaveReq {
        return {id: this.getEntityId(), name: String(this.input.val())};
    }

    public override resetValues(): void {
        this.setEntityId(0);
        this.input.val('');
    }

}

/**
 * EntityEditModal
 */
describe('EntityEditModal', (): void => {

    test('provides a card body, id and close/save buttons', (): void => {
        const modal = new NameModal();

        expect(modal.getElement().find('.modal-body .card-body input[type="text"]').length).toBe(1);
        expect(modal.getFooter().find('button').length).toBe(2);
    });

    test('fromEntry / toSaveRequest / resetValues round-trip', (): void => {
        const modal = new NameModal();

        modal.fromEntry({id: 5, name: 'Alice'});
        expect(modal.getEntityId()).toBe(5);
        expect(modal.toSaveRequest()).toEqual({id: 5, name: 'Alice'});

        modal.resetValues();
        expect(modal.getEntityId()).toBe(0);
        expect(String(modal.input.val())).toBe('');
    });

});

/**
 * A test row type
 */
type Row = {id: number; name: string; role: string};

/**
 * CrudTable
 */
describe('CrudTable', (): void => {

    test('renders columns, rows and a per-row action menu', (): void => {
        let edited = 0;

        const table = new CrudTable<Row>({
            title: 'Users',
            columns: [
                {title: 'Name', render: (r): string => r.name},
                {title: 'Role', width: '120px', render: (r): string => r.role}
            ],
            rowActions: [
                {label: 'Edit', click: (r): void => {
                    edited = r.id;
                }},
                {label: 'Delete', click: (): void => {}}
            ]
        });

        table.setEntries([
            {id: 1, name: 'Alice', role: 'Admin'},
            {id: 2, name: 'Bob', role: 'User'}
        ]);

        expect(table.getElement().hasClass('card')).toBe(true);
        expect(table.getTitleElement().text()).toBe('Users');
        expect(table.getBodyElement().find('table thead th').length).toBe(3); // 2 columns + action column
        expect(table.getBodyElement().find('table tbody tr').length).toBe(2);
        expect(table.getBodyElement().find('tbody tr').first().find('td').length).toBe(3);
        expect(table.getBodyElement().text()).toContain('Alice');
        expect(table.getBodyElement().find('.dropdown-item').length).toBe(4); // 2 actions x 2 rows

        table.getBodyElement().find('tbody tr').first().find('.dropdown-item').first().trigger('click');
        expect(edited).toBe(1);
    });

    test('shows the empty text and no table when there are no entries', (): void => {
        const table = new CrudTable<Row>({
            columns: [{title: 'Name', render: (r): string => r.name}],
            emptyText: 'Nothing here'
        });

        table.setEntries([]);

        expect(table.getBodyElement().find('table').length).toBe(0);
        expect(table.getBodyElement().text()).toContain('Nothing here');
    });

});
