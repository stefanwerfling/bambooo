/**
 * Render a single row for an item.
 * @template T
 */
export type LazyTableBodyRenderRow<T> = (item: T, index: number) => HTMLElement | JQuery;
/**
 * LazyTableBody options
 * @template T
 */
export type LazyTableBodyOptions<T> = {
    tbody: JQuery | HTMLTableSectionElement;
    renderRow: LazyTableBodyRenderRow<T>;
    items?: T[];
    chunkSize?: number;
    threshold?: number;
    scrollTarget?: Window | HTMLElement;
};
/**
 * LazyTableBody — renders large item lists into a tbody in chunks, appending
 * the next chunk as the user scrolls near the bottom. Owns its scroll listener
 * and cleans it up on destroy(). Generalized from the per-project infinite-
 * scroll table renderers.
 *
 * @template T the item type
 */
export declare class LazyTableBody<T> {
    /**
     * tbody element
     * @protected
     * @member {HTMLTableSectionElement}
     */
    protected _tbody: HTMLTableSectionElement;
    /**
     * render row function
     * @protected
     * @member {LazyTableBodyRenderRow<T>}
     */
    protected _renderRow: LazyTableBodyRenderRow<T>;
    /**
     * items
     * @protected
     * @member {T[]}
     */
    protected _items: T[];
    /**
     * chunk size
     * @protected
     * @member {number}
     */
    protected _chunkSize: number;
    /**
     * threshold in px from the bottom
     * @protected
     * @member {number}
     */
    protected _threshold: number;
    /**
     * scroll target
     * @protected
     * @member {Window|HTMLElement}
     */
    protected _scrollTarget: Window | HTMLElement;
    /**
     * rendered row count
     * @protected
     * @member {number}
     */
    protected _renderedCount: number;
    /**
     * scroll handler
     * @protected
     * @member {(() => void)|null}
     */
    protected _scrollHandler: (() => void) | null;
    /**
     * Constructor
     * @param {LazyTableBodyOptions<T>} opt
     */
    constructor(opt: LazyTableBodyOptions<T>);
    /**
     * Set the full item list, reset and render the first chunk.
     * @param {T[]} items
     */
    setItems(items: T[]): void;
    /**
     * Append the next chunk of rows.
     */
    renderMore(): void;
    /**
     * Install the scroll listener.
     * @protected
     */
    protected _installScroll(): void;
    /**
     * Return the number of rendered rows.
     * @returns {number}
     */
    getRenderedCount(): number;
    /**
     * Return the total item count.
     * @returns {number}
     */
    getItemCount(): number;
    /**
     * Remove the scroll listener.
     */
    destroy(): void;
}
