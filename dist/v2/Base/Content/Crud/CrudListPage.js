"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrudListPage = void 0;
const BasePage_1 = require("../../../BasePage");
const Lang_1 = require("../../../Lang/Lang");
const ButtonClass_1 = require("../Button/ButtonClass");
const ButtonDefault_1 = require("../Button/ButtonDefault");
const Icon_1 = require("../Icon/Icon");
const CrudTable_1 = require("./CrudTable");
/**
 * CrudListPage — a reusable list page: a card with a CrudTable, an add button
 * in the card tools, an EntityEditModal for add/edit, and a save/delete/reload
 * loop with toasts. Generalized from the per-project CRUD list pages.
 *
 * @template TEntry the row entry type
 * @template TSaveReq the save-request type
 */
class CrudListPage extends BasePage_1.BasePage {
    /**
     * options
     * @protected
     * @member {CrudListPageOptions<TEntry, TSaveReq>}
     */
    _crudOptions;
    /**
     * edit modal
     * @protected
     * @member {EntityEditModal<TEntry, TSaveReq>}
     */
    _modal;
    /**
     * crud table
     * @protected
     * @member {CrudTable<TEntry>|null}
     */
    _table = null;
    /**
     * Constructor
     * @param {CrudListPageOptions<TEntry, TSaveReq>} opt
     */
    constructor(opt) {
        super({ swal: opt.swal });
        this._crudOptions = opt;
        this._modal = opt.modal;
        if (opt.name) {
            this._name = opt.name;
        }
        this._modal.setOnSave(async () => {
            try {
                const req = this._modal.toSaveRequest();
                await this._crudOptions.save(req);
                this._modal.hide();
                await this.reload();
                await this._toast.fire({
                    icon: 'success',
                    title: this._crudOptions.savedText ?? 'Saved'
                });
            }
            catch (e) {
                await this._toast.fire({ icon: 'error', title: e.message });
            }
        });
    }
    /**
     * loadContent
     * @returns {Promise<void>}
     */
    async loadContent() {
        if (this._crudOptions.title !== undefined) {
            this.setTitle(this._crudOptions.title);
        }
        this.getContent().empty();
        this._table = new CrudTable_1.CrudTable({
            title: this._crudOptions.title,
            columns: this._crudOptions.columns,
            rowActions: this._buildRowActions(),
            emptyText: this._crudOptions.emptyText,
            striped: this._crudOptions.striped,
            cardType: this._crudOptions.cardType,
            actionIcon: this._crudOptions.actionIcon
        });
        new ButtonDefault_1.ButtonDefault({
            icon: 'fa-plus',
            btnClass: ButtonClass_1.ButtonClass.tool,
            title: '',
            click: () => {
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
    async reload() {
        if (!this._table) {
            return;
        }
        this._table.setEntries(await this._crudOptions.load());
        Lang_1.Lang.i().lAll();
    }
    /**
     * Build the row actions (edit, extra actions, delete)
     * @protected
     * @returns {CrudTableRowAction<TEntry>[]}
     */
    _buildRowActions() {
        const actions = [];
        actions.push({
            label: this._crudOptions.editLabel ?? 'Edit',
            icon: Icon_1.IconFa.edit,
            click: (entry) => {
                this._openEdit(entry);
            }
        });
        if (this._crudOptions.rowActions) {
            actions.push(...this._crudOptions.rowActions);
        }
        if (this._crudOptions.delete) {
            actions.push({
                label: this._crudOptions.deleteLabel ?? 'Delete',
                icon: Icon_1.IconFa.trash,
                click: (entry) => {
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
    _openAdd() {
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
    _openEdit(entry) {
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
    async _onDelete(entry) {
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
        }
        catch (e) {
            await this._toast.fire({ icon: 'error', title: e.message });
        }
    }
    /**
     * Return the crud table (or null before loadContent)
     * @returns {CrudTable<TEntry>|null}
     */
    getTable() {
        return this._table;
    }
}
exports.CrudListPage = CrudListPage;
