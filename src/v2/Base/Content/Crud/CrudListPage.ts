import {BasePage, BasePageOptions} from '../../../BasePage';
import {Lang} from '../../../Lang/Lang';
import {ComponentContent} from '../../Component';
import {ButtonClass} from '../Button/ButtonClass';
import {ButtonDefault} from '../Button/ButtonDefault';
import {CardType} from '../Card/Card';
import {IconFa} from '../Icon/Icon';
import {CrudTable, CrudTableColumn, CrudTableRowAction} from './CrudTable';
import {EntityEditModal} from './EntityEditModal';

/**
 * CrudListPage options
 * @template TEntry
 * @template TSaveReq
 */
export type CrudListPageOptions<TEntry, TSaveReq> = BasePageOptions & {
    name?: string;
    title?: ComponentContent;
    columns: CrudTableColumn<TEntry>[];
    load: () => Promise<TEntry[]>;
    modal: EntityEditModal<TEntry, TSaveReq>;
    save: (req: TSaveReq) => Promise<void>;
    delete?: (entry: TEntry) => Promise<void>;
    rowActions?: CrudTableRowAction<TEntry>[];
    addLabel?: ComponentContent;
    addTitle?: ComponentContent;
    editLabel?: ComponentContent;
    editTitle?: ComponentContent;
    deleteLabel?: ComponentContent;
    deleteConfirm?: string;
    savedText?: string;
    deletedText?: string;
    emptyText?: ComponentContent;
    striped?: boolean;
    cardType?: CardType;
    actionIcon?: IconFa|string;
};

/**
 * CrudListPage — a reusable list page: a card with a CrudTable, an add button
 * in the card tools, an EntityEditModal for add/edit, and a save/delete/reload
 * loop with toasts. Generalized from the per-project CRUD list pages.
 *
 * @template TEntry the row entry type
 * @template TSaveReq the save-request type
 */
export class CrudListPage<TEntry, TSaveReq> extends BasePage {

    /**
     * options
     * @protected
     * @member {CrudListPageOptions<TEntry, TSaveReq>}
     */
    protected _crudOptions: CrudListPageOptions<TEntry, TSaveReq>;

    /**
     * edit modal
     * @protected
     * @member {EntityEditModal<TEntry, TSaveReq>}
     */
    protected _modal: EntityEditModal<TEntry, TSaveReq>;

    /**
     * crud table
     * @protected
     * @member {CrudTable<TEntry>|null}
     */
    protected _table: CrudTable<TEntry>|null = null;

    /**
     * Constructor
     * @param {CrudListPageOptions<TEntry, TSaveReq>} opt
     */
    public constructor(opt: CrudListPageOptions<TEntry, TSaveReq>) {
        super({swal: opt.swal});

        this._crudOptions = opt;
        this._modal = opt.modal;

        if (opt.name) {
            this._name = opt.name;
        }

        this._modal.setOnSave(async(): Promise<void> => {
            try {
                const req = this._modal.toSaveRequest();

                await this._crudOptions.save(req);
                this._modal.hide();
                await this.reload();

                await this._toast.fire({
                    icon: 'success',
                    title: this._crudOptions.savedText ?? 'Saved'
                });
            } catch (e) {
                await this._toast.fire({icon: 'error', title: (e as Error).message});
            }
        });
    }

    /**
     * loadContent
     * @returns {Promise<void>}
     */
    public override async loadContent(): Promise<void> {
        if (this._crudOptions.title !== undefined) {
            this.setTitle(this._crudOptions.title);
        }

        this.getContent().empty();

        this._table = new CrudTable<TEntry>({
            title: this._crudOptions.title,
            columns: this._crudOptions.columns,
            rowActions: this._buildRowActions(),
            emptyText: this._crudOptions.emptyText,
            striped: this._crudOptions.striped,
            cardType: this._crudOptions.cardType,
            actionIcon: this._crudOptions.actionIcon
        });

        new ButtonDefault({
            icon: 'fa-plus',
            btnClass: ButtonClass.tool,
            title: '',
            click: (): void => {
                this._openAdd();
            }
        }).appendTo(this._table.getToolsElement());

        this._table.appendTo(this.getContent().getContentFluidElement());

        await this.reload();
    }

    /**
     * Reload the table entries
     * @returns {Promise<void>}
     */
    public async reload(): Promise<void> {
        if (!this._table) {
            return;
        }

        this._table.setEntries(await this._crudOptions.load());
        Lang.i().lAll();
    }

    /**
     * Build the row actions (edit, extra actions, delete)
     * @protected
     * @returns {CrudTableRowAction<TEntry>[]}
     */
    protected _buildRowActions(): CrudTableRowAction<TEntry>[] {
        const actions: CrudTableRowAction<TEntry>[] = [];

        actions.push({
            label: this._crudOptions.editLabel ?? 'Edit',
            icon: IconFa.edit,
            click: (entry): void => {
                this._openEdit(entry);
            }
        });

        if (this._crudOptions.rowActions) {
            actions.push(...this._crudOptions.rowActions);
        }

        if (this._crudOptions.delete) {
            actions.push({
                label: this._crudOptions.deleteLabel ?? 'Delete',
                icon: IconFa.trash,
                click: (entry): Promise<void> => {
                    return this._onDelete(entry);
                }
            });
        }

        return actions;
    }

    /**
     * Open the add dialog
     * @protected
     */
    protected _openAdd(): void {
        this._modal.resetValues();

        if (this._crudOptions.addTitle !== undefined) {
            this._modal.setTitle(this._crudOptions.addTitle);
        }

        this._modal.show();
    }

    /**
     * Open the edit dialog
     * @param {TEntry} entry
     * @protected
     */
    protected _openEdit(entry: TEntry): void {
        this._modal.resetValues();
        this._modal.fromEntry(entry);

        if (this._crudOptions.editTitle !== undefined) {
            this._modal.setTitle(this._crudOptions.editTitle);
        }

        this._modal.show();
    }

    /**
     * Delete an entry (with optional confirm) and reload
     * @param {TEntry} entry
     * @protected
     * @returns {Promise<void>}
     */
    protected async _onDelete(entry: TEntry): Promise<void> {
        if (this._crudOptions.deleteConfirm && !confirm(this._crudOptions.deleteConfirm)) {
            return;
        }

        if (!this._crudOptions.delete) {
            return;
        }

        try {
            await this._crudOptions.delete(entry);
            await this.reload();

            await this._toast.fire({
                icon: 'success',
                title: this._crudOptions.deletedText ?? 'Deleted'
            });
        } catch (e) {
            await this._toast.fire({icon: 'error', title: (e as Error).message});
        }
    }

    /**
     * Return the crud table (or null before loadContent)
     * @returns {CrudTable<TEntry>|null}
     */
    public getTable(): CrudTable<TEntry>|null {
        return this._table;
    }

}
