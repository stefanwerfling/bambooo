import {Component, ComponentContent} from '../../Component';
import {WidgetOptions} from '../../Widget';
import {Card, CardBodyType, CardOptions, CardType} from '../Card/Card';
import {ButtonMenu} from '../Form/ButtonMenu';
import {IconFa} from '../Icon/Icon';
import {Table} from '../Table/Table';
import {Td} from '../Table/Td';
import {Th} from '../Table/Th';
import {Tr} from '../Table/Tr';

/**
 * A column definition for a CrudTable
 * @template TEntry
 */
export type CrudTableColumn<TEntry> = {
    title?: ComponentContent;
    width?: string;
    render: (entry: TEntry) => ComponentContent;
};

/**
 * A row action for a CrudTable (rendered into a dropdown menu)
 * @template TEntry
 */
export type CrudTableRowAction<TEntry> = {
    label: ComponentContent;
    icon?: IconFa|string;
    click: (entry: TEntry) => void|Promise<void>;
    visible?: (entry: TEntry) => boolean;
};

/**
 * CrudTable options
 * @template TEntry
 */
export type CrudTableOptions<TEntry> = WidgetOptions & {
    title?: ComponentContent;
    cardType?: CardType;
    columns: CrudTableColumn<TEntry>[];
    rowActions?: CrudTableRowAction<TEntry>[];
    striped?: boolean;
    emptyText?: ComponentContent;
    actionIcon?: IconFa|string;

    /**
     * Initial entries to render
     * @member {TEntry[]}
     */
    entries?: TEntry[];
};

/**
 * CrudTable — a Card + Table rendered from column definitions with a per-row
 * action dropdown. Call setEntries() to (re)render the rows.
 *
 * @template TEntry the row entry type
 */
export class CrudTable<TEntry> extends Card {

    /**
     * columns
     * @protected
     * @member {CrudTableColumn<TEntry>[]}
     */
    protected _columns: CrudTableColumn<TEntry>[];

    /**
     * row actions
     * @protected
     * @member {CrudTableRowAction<TEntry>[]}
     */
    protected _rowActions: CrudTableRowAction<TEntry>[];

    /**
     * striped
     * @protected
     * @member {boolean}
     */
    protected _striped: boolean;

    /**
     * empty text
     * @protected
     * @member {ComponentContent}
     */
    protected _emptyText: ComponentContent;

    /**
     * action icon
     * @protected
     * @member {IconFa|string}
     */
    protected _actionIcon: IconFa|string;

    /**
     * Constructor
     * @param {CrudTableOptions<TEntry>} opt
     */
    public constructor(opt: CrudTableOptions<TEntry>) {
        const cardOptions: CardOptions = {
            class: opt.class,
            id: opt.id,
            name: opt.name,
            bodyType: CardBodyType.none,
            title: opt.title,
            cardType: opt.cardType
        };

        super(cardOptions);

        this._columns = opt.columns;
        this._rowActions = opt.rowActions ?? [];
        this._striped = opt.striped ?? true;
        this._emptyText = opt.emptyText ?? 'No entries';
        this._actionIcon = opt.actionIcon ?? IconFa.bars;

        if (opt.entries !== undefined) {
            this.setEntries(opt.entries);
        }
    }

    /**
     * (Re)render the table with the given entries
     * @param {TEntry[]} entries
     */
    public setEntries(entries: TEntry[]): void {
        this.getBodyElement().empty();

        if (entries.length === 0) {
            const empty = jQuery('<div class="p-3 text-muted"/>').appendTo(this.getBodyElement());
            Component.appendContentTo(empty, this._emptyText);
            return;
        }

        const headCells: Th[] = this._columns.map((column): Th => {
            return new Th({value: column.title, width: column.width});
        });

        if (this._rowActions.length > 0) {
            headCells.push(new Th({width: '60px'}));
        }

        const bodyRows: Tr[] = entries.map((entry): Tr => {
            const cells: Td[] = this._columns.map((column): Td => {
                return new Td({value: column.render(entry)});
            });

            if (this._rowActions.length > 0) {
                cells.push(new Td({value: this._buildActionMenu(entry)}));
            }

            return new Tr({children: cells});
        });

        const table = new Table({
            striped: this._striped,
            head: new Tr({children: headCells}),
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
    protected _buildActionMenu(entry: TEntry): ButtonMenu {
        const menu = new ButtonMenu({
            icon: this._actionIcon,
            positionRight: true
        });

        for (const action of this._rowActions) {
            if (action.visible && !action.visible(entry)) {
                continue;
            }

            menu.addMenuItem(
                action.label,
                (): void => {
                    action.click(entry);
                },
                action.icon
            );
        }

        return menu;
    }

}
