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
    /**
     * Make the wrapper size its own scroll height to fill the viewport
     * (default `true`). When on, the widget measures its real top offset and
     * caps its `max-height` so its bottom lands a small gap above the viewport
     * edge — no matter how much page chrome sits above it. This replaces the
     * old fixed `max-height: calc(100vh - <const>)` in CSS, which broke
     * whenever the surrounding layout (navbar/header height) changed.
     * @member {boolean}
     */
    autoHeight?: boolean;
    /**
     * Gap in px kept between the wrapper's bottom and the viewport bottom when
     * `autoHeight` is on (default `24`).
     * @member {number}
     */
    autoHeightBottomGap?: number;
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
     * Whether the wrapper sizes its own scroll height to the viewport.
     * @protected
     * @member {boolean}
     */
    protected _autoHeight: boolean;
    /**
     * Gap kept below the wrapper when `_autoHeight` is on.
     * @protected
     * @member {number}
     */
    protected _autoHeightBottomGap: number;
    /**
     * Guards against running more than one height recalc per animation frame
     * while resize events stream in.
     * @protected
     * @member {boolean}
     */
    protected _autoHeightScheduled: boolean;
    /**
     * Window resize handler (bound once so it can be removed again). Recomputes
     * the wrapper height on the next frame; self-unregisters once the wrapper
     * has left the DOM so a re-rendered page does not leak listeners.
     * @protected
     */
    protected _onWindowResize: () => void;
    /**
     * Constructor
     * @param {TableWrapperOptions<T>} opt
     */
    constructor(opt?: TableWrapperOptions<T>);
    /**
     * Append to a parent and, once mounted, size the scroll height to the
     * viewport. Measuring here (not in the constructor) means the element is
     * already in the DOM, so its real top offset is known.
     * @param {Component|JQuery|string} telement
     */
    appendTo(telement: Parameters<Widget['appendTo']>[0]): void;
    /**
     * Cap the wrapper's height so its bottom sits `_autoHeightBottomGap` px
     * above the viewport bottom, using its live top offset. No-op while the
     * element is detached; a detached element also drops the resize listener so
     * a re-rendered page does not accumulate stale handlers.
     *
     * A first estimate `innerHeight - top - gap` ignores whatever sits *below*
     * the wrapper (card margins/padding, a page footer). That surplus can push
     * an ancestor past the viewport and add a SECOND scrollbar next to the
     * wrapper's own. So after applying the estimate we measure the real overflow
     * of the nearest scrolling ancestor (or the page) and shrink by exactly that
     * — the wrapper ends up the only scrollbar, whatever the layout below it.
     * @protected
     */
    protected _applyAutoHeight(): void;
    /**
     * Return by how many px the wrapper's nearest scrolling ancestor (or, if
     * none scrolls, the page) exceeds its own client height — i.e. the size of
     * the unwanted outer scrollbar. 0 when nothing overflows.
     * @param {HTMLElement} el
     * @protected
     * @returns {number}
     */
    protected static _nearestScrollOverflow(el: HTMLElement): number;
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
