import { Widget, WidgetOptions } from '../../Widget';
import { Table, TableStyleOptions } from './Table';
/**
 * TableDataLoader
 * @template T
 */
export type TableDataLoader<T> = (page: number) => Promise<T[]>;
/**
 * TableRowRenderer
 * @template T
 */
export type TableRowRenderer<T> = (table: Table, item: T) => void;
/**
 * TableWrapper options
 */
export type TableWrapperOptions<T> = WidgetOptions & {
    tableOptions?: TableStyleOptions;
    /**
     * Data loader for the table data source
     * @member {TableDataLoader<T>}
     */
    loader?: TableDataLoader<T>;
    /**
     * Row renderer for the table data source
     * @member {TableRowRenderer<T>}
     */
    renderer?: TableRowRenderer<T>;
};
/**
 * TableWrapper object
 * @template T
 */
export declare class TableWrapper<T> extends Widget {
    /**
     * Table
     * @protected
     * @member {Table}
     */
    protected _table: Table;
    /**
     * Sentinel
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _sentinel: JQuery<HTMLDivElement>;
    /**
     * Observer
     * @protected
     * @member {IntersectionObserver}
     */
    protected _observer?: IntersectionObserver;
    /**
     * Page
     * @protected
     * @member {number}
     */
    protected _page: number;
    /**
     * Loading
     * @protected
     * @member {boolean}
     */
    protected _loading: boolean;
    /**
     * Has more
     * @protected
     * @member {boolean}
     */
    protected _hasMore: boolean;
    /**
     * Loader
     * @protected
     * @member {TableDataLoader<T>}
     */
    protected _loader?: TableDataLoader<T>;
    /**
     * Renderer
     * @protected
     * @member {TableRowRenderer<T>}
     */
    protected _renderer?: TableRowRenderer<T>;
    /**
     * Constructor
     * @param {TableWrapperOptions<T>} opt
     */
    constructor(opt?: TableWrapperOptions<T>);
    /**
     * Init observer
     * @protected
     */
    protected _initObserver(): void;
    /**
     * Set data source
     * @param {TableDataLoader<T>} loader
     * @param {TableRowRenderer<T>} renderer
     * @param {boolean} reset
     */
    setDataSource(loader: TableDataLoader<T>, renderer: TableRowRenderer<T>, reset?: boolean): void;
    /**
     * Reset
     * @returns {Promise<void>}
     */
    reset(): Promise<void>;
    /**
     * Try load
     * @protected
     * @returns {Promise<void>}
     */
    protected _tryLoad(): Promise<void>;
    /**
     * Load next
     * @protected
     * @returns {Promise<void>}
     */
    protected _loadNext(): Promise<void>;
    /**
     * Return table
     * @returns {Table}
     */
    getTable(): Table;
}
