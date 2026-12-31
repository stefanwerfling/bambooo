import { Widget, WidgetOptions } from '../../Widget';
/**
 * Texts of a ValueTable
 */
export type ValueTableTexts = {
    /**
     * column titles, default 'Name' / 'Value'
     */
    name?: string;
    value?: string;
    /**
     * shown for an empty object, default 'No values.'
     */
    empty?: string;
    /**
     * yes / no for booleans
     */
    yes?: string;
    no?: string;
    /**
     * '%d items' of a list, '%d more' after the row limit
     */
    items?: string;
    more?: string;
};
/**
 * ValueTable options
 */
export type ValueTableOptions = WidgetOptions & {
    value?: unknown;
    /**
     * label of a top-level key (null: the key)
     */
    labelFn?: (path: string) => string | null;
    /**
     * rows at most, default 500
     */
    maxRows?: number;
    /**
     * nesting shown as rows, deeper values as JSON text, default 6
     */
    maxDepth?: number;
    texts?: ValueTableTexts;
};
/**
 * ValueTable - shows data (params, results) as a readable two column table instead of JSON: nested objects and
 * lists as indented rows, values by type (text, number, yes / no, empty, date-like strings unchanged).
 */
export declare class ValueTable extends Widget {
    /**
     * table body
     * @protected
     * @member {JQuery}
     */
    protected _tbody: JQuery;
    /**
     * options
     * @protected
     * @member {ValueTableOptions}
     */
    protected _options: ValueTableOptions;
    /**
     * rows written
     * @protected
     * @member {number}
     */
    protected _rows: number;
    /**
     * rows left out
     * @protected
     * @member {number}
     */
    protected _skipped: number;
    /**
     * Constructor
     * @param {ValueTableOptions} opt
     */
    constructor(opt?: ValueTableOptions);
    /**
     * Set the value
     * @param {unknown} value
     */
    setValue(value: unknown): void;
    /**
     * Plain object
     * @param {unknown} value
     * @returns {boolean}
     * @protected
     */
    protected static _isObject(value: unknown): value is Record<string, unknown>;
    /**
     * Rows of an object
     * @param {Record<string, unknown>} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    protected _object(value: Record<string, unknown>, prefix: string, depth: number): void;
    /**
     * Rows of a list
     * @param {unknown[]} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    protected _list(value: unknown[], prefix: string, depth: number): void;
    /**
     * Row of a key and its children
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @protected
     */
    protected _entry(name: string, path: string, value: unknown, depth: number): void;
    /**
     * One row
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @param {boolean} group the value follows as rows
     * @protected
     */
    protected _row(name: string, path: string, value: unknown, depth: number, group: boolean): void;
    /**
     * Value by type
     * @param {unknown} value
     * @returns {JQuery}
     * @protected
     */
    protected _format(value: unknown): JQuery;
}
