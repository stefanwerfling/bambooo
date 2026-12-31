import { Component } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Size of a cell: S = a quarter, M = half, L = full width (on large screens)
 */
export declare enum DashboardSize {
    S = "S",
    M = "M",
    L = "L"
}
/**
 * Cell of a DashboardGrid
 */
export type DashboardGridItem = {
    id: string;
    size?: DashboardSize | `${DashboardSize}`;
    /**
     * name in the edit bar (plain text), default the id
     */
    title?: string;
    content: JQuery | Component;
};
/**
 * Persisted layout entry
 */
export type DashboardLayoutItem = {
    id: string;
    size: DashboardSize | `${DashboardSize}`;
};
/**
 * Called after the user changed the layout (order, sizes)
 */
export type DashboardLayoutChangeFn = (layout: DashboardLayoutItem[]) => void;
/**
 * DashboardGrid options
 */
export type DashboardGridOptions = WidgetOptions & {
    items?: DashboardGridItem[];
    /**
     * start in edit mode (drag, sizes)
     */
    editable?: boolean;
    onLayoutChange?: DashboardLayoutChangeFn;
};
/**
 * DashboardGrid - responsive 12 column CSS grid of cells (S 3, M 6, L 12 columns; tablets S 6 / M 12, phones 12). In
 * edit mode each cell gets a bar: drag handle, move earlier / later, size S / M / L; changes are reported as a
 * layout (order + sizes) the app persists, and applied again with setLayout().
 */
export declare class DashboardGrid extends Widget {
    /**
     * columns per size on large screens
     */
    static readonly SPAN: Readonly<Record<string, number>>;
    /**
     * style element id
     */
    static readonly STYLE_ID = "bambooo-dashboard-grid-style";
    /**
     * cells by id
     * @protected
     * @member {Map<string, JQuery>}
     */
    protected _cells: Map<string, JQuery>;
    /**
     * edit mode
     * @protected
     * @member {boolean}
     */
    protected _editable: boolean;
    /**
     * change callback
     * @protected
     * @member {DashboardLayoutChangeFn|null}
     */
    protected _onChange: DashboardLayoutChangeFn | null;
    /**
     * cell being dragged
     * @protected
     * @member {JQuery|null}
     */
    protected _dragged: JQuery | null;
    /**
     * Constructor
     * @param {DashboardGridOptions} opt
     */
    constructor(opt?: DashboardGridOptions);
    /**
     * Add a cell
     * @param {DashboardGridItem} item
     */
    addItem(item: DashboardGridItem): void;
    /**
     * Remove a cell
     * @param {string} id
     */
    removeItem(id: string): void;
    /**
     * Set the size of a cell
     * @param {string} id
     * @param {DashboardSize} size
     */
    setSize(id: string, size: DashboardSize | `${DashboardSize}`): void;
    /**
     * Move a cell by a step (-1 earlier, 1 later) and report the layout
     * @param {string} id
     * @param {number} step
     */
    move(id: string, step: number): void;
    /**
     * Edit mode on / off
     * @param {boolean} editable
     */
    setEditable(editable: boolean): void;
    /**
     * Edit mode
     * @returns {boolean}
     */
    isEditable(): boolean;
    /**
     * Current layout (order and sizes)
     * @returns {DashboardLayoutItem[]}
     */
    getLayout(): DashboardLayoutItem[];
    /**
     * Apply a stored layout: known cells in its order and size, the others keep theirs after them
     * @param {DashboardLayoutItem[]} layout
     */
    setLayout(layout: DashboardLayoutItem[]): void;
    /**
     * Set the layout change callback
     * @param {DashboardLayoutChangeFn|null} fn
     */
    setLayoutChangeFn(fn: DashboardLayoutChangeFn | null): void;
    /**
     * Report the layout
     * @protected
     */
    protected _emit(): void;
    /**
     * Grid CSS (once per document)
     * @protected
     */
    protected static _installStyle(): void;
}
