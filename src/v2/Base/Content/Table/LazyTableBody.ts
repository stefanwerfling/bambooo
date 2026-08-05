/**
 * Render a single row for an item.
 * @template T
 */
export type LazyTableBodyRenderRow<T> = (item: T, index: number) => HTMLElement|JQuery;

/**
 * LazyTableBody options
 * @template T
 */
export type LazyTableBodyOptions<T> = {
    tbody: JQuery|HTMLTableSectionElement;
    renderRow: LazyTableBodyRenderRow<T>;
    items?: T[];
    chunkSize?: number;
    threshold?: number;
    scrollTarget?: Window|HTMLElement;
};

/**
 * LazyTableBody — renders large item lists into a tbody in chunks, appending
 * the next chunk as the user scrolls near the bottom. Owns its scroll listener
 * and cleans it up on destroy(). Generalized from the per-project infinite-
 * scroll table renderers.
 *
 * @template T the item type
 */
export class LazyTableBody<T> {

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
    protected _items: T[] = [];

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
    protected _scrollTarget: Window|HTMLElement;

    /**
     * rendered row count
     * @protected
     * @member {number}
     */
    protected _renderedCount: number = 0;

    /**
     * scroll handler
     * @protected
     * @member {(() => void)|null}
     */
    protected _scrollHandler: (() => void)|null = null;

    /**
     * Constructor
     * @param {LazyTableBodyOptions<T>} opt
     */
    public constructor(opt: LazyTableBodyOptions<T>) {
        this._tbody = (opt.tbody instanceof HTMLElement ? opt.tbody : opt.tbody[0]) as HTMLTableSectionElement;
        this._renderRow = opt.renderRow;
        this._chunkSize = opt.chunkSize ?? 100;
        this._threshold = opt.threshold ?? 500;
        this._scrollTarget = opt.scrollTarget ?? window;

        this._installScroll();
        this.setItems(opt.items ?? []);
    }

    /**
     * Set the full item list, reset and render the first chunk.
     * @param {T[]} items
     */
    public setItems(items: T[]): void {
        this._items = items;
        this._renderedCount = 0;

        while (this._tbody.firstChild) {
            this._tbody.removeChild(this._tbody.firstChild);
        }

        this.renderMore();
    }

    /**
     * Append the next chunk of rows.
     */
    public renderMore(): void {
        const end = Math.min(this._renderedCount + this._chunkSize, this._items.length);

        for (let i = this._renderedCount; i < end; i++) {
            const rendered = this._renderRow(this._items[i], i);
            const node: HTMLElement = rendered instanceof HTMLElement ? rendered : (rendered as JQuery)[0];

            if (node) {
                this._tbody.appendChild(node);
            }
        }

        this._renderedCount = end;
    }

    /**
     * Install the scroll listener.
     * @protected
     */
    protected _installScroll(): void {
        this._scrollHandler = (): void => {
            if (this._renderedCount >= this._items.length) {
                return;
            }

            const rect = this._tbody.getBoundingClientRect();
            const viewportBottom = this._scrollTarget === window
                ? window.innerHeight
                : (this._scrollTarget as HTMLElement).getBoundingClientRect().bottom;

            if (rect.bottom - viewportBottom < this._threshold) {
                this.renderMore();
            }
        };

        this._scrollTarget.addEventListener('scroll', this._scrollHandler, {passive: true});
    }

    /**
     * Return the number of rendered rows.
     * @returns {number}
     */
    public getRenderedCount(): number {
        return this._renderedCount;
    }

    /**
     * Return the total item count.
     * @returns {number}
     */
    public getItemCount(): number {
        return this._items.length;
    }

    /**
     * Remove the scroll listener.
     */
    public destroy(): void {
        if (this._scrollHandler !== null) {
            this._scrollTarget.removeEventListener('scroll', this._scrollHandler);
            this._scrollHandler = null;
        }
    }

}
