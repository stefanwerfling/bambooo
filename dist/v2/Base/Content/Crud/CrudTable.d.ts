import { ComponentContent } from '../../Component';
import { WidgetOptions } from '../../Widget';
import { Card, CardType } from '../Card/Card';
import { ButtonMenu } from '../Form/ButtonMenu';
import { IconFa } from '../Icon/Icon';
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
    icon?: IconFa | string;
    click: (entry: TEntry) => void | Promise<void>;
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
    actionIcon?: IconFa | string;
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
export declare class CrudTable<TEntry> extends Card {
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
    protected _actionIcon: IconFa | string;
    /**
     * Constructor
     * @param {CrudTableOptions<TEntry>} opt
     */
    constructor(opt: CrudTableOptions<TEntry>);
    /**
     * (Re)render the table with the given entries
     * @param {TEntry[]} entries
     */
    setEntries(entries: TEntry[]): void;
    /**
     * Build the per-row action dropdown menu
     * @param {TEntry} entry
     * @protected
     * @returns {ButtonMenu}
     */
    protected _buildActionMenu(entry: TEntry): ButtonMenu;
}
