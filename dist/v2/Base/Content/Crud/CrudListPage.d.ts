import { BasePage, BasePageOptions } from '../../../BasePage';
import { ComponentContent } from '../../Component';
import { CardType } from '../Card/Card';
import { IconFa } from '../Icon/Icon';
import { CrudTable, CrudTableColumn, CrudTableRowAction } from './CrudTable';
import { EntityEditModal } from './EntityEditModal';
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
    actionIcon?: IconFa | string;
};
/**
 * CrudListPage — a reusable list page: a card with a CrudTable, an add button
 * in the card tools, an EntityEditModal for add/edit, and a save/delete/reload
 * loop with toasts. Generalized from the per-project CRUD list pages.
 *
 * @template TEntry the row entry type
 * @template TSaveReq the save-request type
 */
export declare class CrudListPage<TEntry, TSaveReq> extends BasePage {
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
    protected _table: CrudTable<TEntry> | null;
    /**
     * Constructor
     * @param {CrudListPageOptions<TEntry, TSaveReq>} opt
     */
    constructor(opt: CrudListPageOptions<TEntry, TSaveReq>);
    /**
     * loadContent
     * @returns {Promise<void>}
     */
    loadContent(): Promise<void>;
    /**
     * Reload the table entries
     * @returns {Promise<void>}
     */
    reload(): Promise<void>;
    /**
     * Build the row actions (edit, extra actions, delete)
     * @protected
     * @returns {CrudTableRowAction<TEntry>[]}
     */
    protected _buildRowActions(): CrudTableRowAction<TEntry>[];
    /**
     * Open the add dialog
     * @protected
     */
    protected _openAdd(): void;
    /**
     * Open the edit dialog
     * @param {TEntry} entry
     * @protected
     */
    protected _openEdit(entry: TEntry): void;
    /**
     * Delete an entry (with optional confirm) and reload
     * @param {TEntry} entry
     * @protected
     * @returns {Promise<void>}
     */
    protected _onDelete(entry: TEntry): Promise<void>;
    /**
     * Return the crud table (or null before loadContent)
     * @returns {CrudTable<TEntry>|null}
     */
    getTable(): CrudTable<TEntry> | null;
}
