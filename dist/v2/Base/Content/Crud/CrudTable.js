"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrudTable = void 0;
const Component_1 = require("../../Component");
const Card_1 = require("../Card/Card");
const ButtonMenu_1 = require("../Form/ButtonMenu");
const Icon_1 = require("../Icon/Icon");
const Table_1 = require("../Table/Table");
const Td_1 = require("../Table/Td");
const Th_1 = require("../Table/Th");
const Tr_1 = require("../Table/Tr");
/**
 * CrudTable — a Card + Table rendered from column definitions with a per-row
 * action dropdown. Call setEntries() to (re)render the rows.
 *
 * @template TEntry the row entry type
 */
class CrudTable extends Card_1.Card {
    /**
     * columns
     * @protected
     * @member {CrudTableColumn<TEntry>[]}
     */
    _columns;
    /**
     * row actions
     * @protected
     * @member {CrudTableRowAction<TEntry>[]}
     */
    _rowActions;
    /**
     * striped
     * @protected
     * @member {boolean}
     */
    _striped;
    /**
     * empty text
     * @protected
     * @member {ComponentContent}
     */
    _emptyText;
    /**
     * action icon
     * @protected
     * @member {IconFa|string}
     */
    _actionIcon;
    /**
     * Constructor
     * @param {CrudTableOptions<TEntry>} opt
     */
    constructor(opt) {
        const cardOptions = {
            class: opt.class,
            id: opt.id,
            name: opt.name,
            bodyType: Card_1.CardBodyType.none,
            title: opt.title,
            cardType: opt.cardType
        };
        super(cardOptions);
        this._columns = opt.columns;
        this._rowActions = opt.rowActions ?? [];
        this._striped = opt.striped ?? true;
        this._emptyText = opt.emptyText ?? 'No entries';
        this._actionIcon = opt.actionIcon ?? Icon_1.IconFa.bars;
        if (opt.entries !== undefined) {
            this.setEntries(opt.entries);
        }
    }
    /**
     * (Re)render the table with the given entries
     * @param {TEntry[]} entries
     */
    setEntries(entries) {
        this.getBodyElement().empty();
        if (entries.length === 0) {
            const empty = jQuery('<div class="p-3 text-muted"/>').appendTo(this.getBodyElement());
            Component_1.Component.appendContentTo(empty, this._emptyText);
            return;
        }
        const headCells = this._columns.map((column) => {
            return new Th_1.Th({ value: column.title, width: column.width });
        });
        if (this._rowActions.length > 0) {
            headCells.push(new Th_1.Th({ width: '60px' }));
        }
        const bodyRows = entries.map((entry) => {
            const cells = this._columns.map((column) => {
                return new Td_1.Td({ value: column.render(entry) });
            });
            if (this._rowActions.length > 0) {
                cells.push(new Td_1.Td({ value: this._buildActionMenu(entry) }));
            }
            return new Tr_1.Tr({ children: cells });
        });
        const table = new Table_1.Table({
            striped: this._striped,
            head: new Tr_1.Tr({ children: headCells }),
            body: bodyRows
        });
        table.appendTo(this.getBodyElement());
    }
    /**
     * Build the per-row action dropdown menu
     * @param {TEntry} entry
     * @protected
     * @returns {ButtonMenu}
     */
    _buildActionMenu(entry) {
        const menu = new ButtonMenu_1.ButtonMenu({
            icon: this._actionIcon,
            positionRight: true
        });
        for (const action of this._rowActions) {
            if (action.visible && !action.visible(entry)) {
                continue;
            }
            menu.addMenuItem(action.label, () => {
                action.click(entry);
            }, action.icon);
        }
        return menu;
    }
}
exports.CrudTable = CrudTable;
