// sweetalert2 toasts need real browser APIs; stub them for jsdom.
jest.mock('sweetalert2', () => {
    return {
        __esModule: true,
        default: {
            mixin: (): {fire: () => Promise<object>} => {
                return {
                    fire: async(): Promise<object> => {
                        return {};
                    }
                };
            }
        }
    };
});

import {CrudListPage} from '../../../src/v2/Base/Content/Crud/CrudListPage';
import {EntityEditModal} from '../../../src/v2/Base/Content/Crud/EntityEditModal';
import {Wrapper} from '../../../src/v2/Base/Wrapper';
import {PageLoader} from '../../../src/v2/PageLoader';

/**
 * Test entry / save-request
 */
type Entry = {id: number; name: string};
type SaveReq = {id: number; name: string};

/**
 * A concrete edit modal
 */
class NameModal extends EntityEditModal<Entry, SaveReq> {

    public input: JQuery = jQuery('<input type="text">');

    public constructor() {
        super({id: 'nm'});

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
 * CrudListPage
 */
describe('CrudListPage', (): void => {

    test('renders the list and runs the add/edit/delete flow', async(): Promise<void> => {
        document.body.innerHTML = '<div class="wrapper"></div>';

        const wrapper = new Wrapper();
        const loader = PageLoader.getInstance({wrapper});

        const store: Entry[] = [{id: 1, name: 'Alice'}, {id: 2, name: 'Bob'}];
        let saved: SaveReq|null = null;
        let deleted = 0;

        const modal = new NameModal();
        const page = new CrudListPage<Entry, SaveReq>({
            title: 'Users',
            columns: [{title: 'Name', render: (e): string => e.name}],
            load: async(): Promise<Entry[]> => store,
            modal,
            save: async(req): Promise<void> => {
                saved = req;
            },
            delete: async(e): Promise<void> => {
                deleted = e.id;
            }
        });

        await loader.load(page);

        const content = jQuery('.content-wrapper section.content .container-fluid');

        // table + add button + edit/delete actions
        expect(content.find('.card table tbody tr').length).toBe(2);
        expect(content.find('.card .card-tools button').length).toBe(1);
        expect(content.find('.card table tbody .dropdown-item').length).toBe(4);

        // edit row 1 -> modal populated
        content.find('table tbody tr').eq(0).find('.dropdown-item').eq(0).trigger('click');
        expect(modal.getEntityId()).toBe(1);
        expect(String(modal.input.val())).toBe('Alice');

        // save the modal -> save callback receives the request
        modal.getFooter().find('button').last().trigger('click');
        await new Promise((r): void => {
            setTimeout(r, 0);
        });
        expect(saved).toEqual({id: 1, name: 'Alice'});

        // delete row 2
        content.find('table tbody tr').eq(1).find('.dropdown-item').eq(1).trigger('click');
        await new Promise((r): void => {
            setTimeout(r, 0);
        });
        expect(deleted).toBe(2);
    });

});
