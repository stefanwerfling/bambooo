"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LazyTableBody = void 0;
/**
 * LazyTableBody — renders large item lists into a tbody in chunks, appending
 * the next chunk as the user scrolls near the bottom. Owns its scroll listener
 * and cleans it up on destroy(). Generalized from the per-project infinite-
 * scroll table renderers.
 *
 * @template T the item type
 */
class LazyTableBody {
    /**
     * tbody element
     * @protected
     * @member {HTMLTableSectionElement}
     */
    _tbody;
    /**
     * render row function
     * @protected
     * @member {LazyTableBodyRenderRow<T>}
     */
    _renderRow;
    /**
     * items
     * @protected
     * @member {T[]}
     */
    _items = [];
    /**
     * chunk size
     * @protected
     * @member {number}
     */
    _chunkSize;
    /**
     * threshold in px from the bottom
     * @protected
     * @member {number}
     */
    _threshold;
    /**
     * scroll target
     * @protected
     * @member {Window|HTMLElement}
     */
    _scrollTarget;
    /**
     * rendered row count
     * @protected
     * @member {number}
     */
    _renderedCount = 0;
    /**
     * scroll handler
     * @protected
     * @member {(() => void)|null}
     */
    _scrollHandler = null;
    /**
     * Constructor
     * @param {LazyTableBodyOptions<T>} opt
     */
    constructor(opt) {
        this._tbody = (opt.tbody instanceof HTMLElement ? opt.tbody : opt.tbody[0]);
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
    setItems(items) {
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
    renderMore() {
        const end = Math.min(this._renderedCount + this._chunkSize, this._items.length);
        for (let i = this._renderedCount; i < end; i++) {
            const rendered = this._renderRow(this._items[i], i);
            const node = rendered instanceof HTMLElement ? rendered : rendered[0];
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
    _installScroll() {
        this._scrollHandler = () => {
            if (this._renderedCount >= this._items.length) {
                return;
            }
            const rect = this._tbody.getBoundingClientRect();
            const viewportBottom = this._scrollTarget === window
                ? window.innerHeight
                : this._scrollTarget.getBoundingClientRect().bottom;
            if (rect.bottom - viewportBottom < this._threshold) {
                this.renderMore();
            }
        };
        this._scrollTarget.addEventListener('scroll', this._scrollHandler, { passive: true });
    }
    /**
     * Return the number of rendered rows.
     * @returns {number}
     */
    getRenderedCount() {
        return this._renderedCount;
    }
    /**
     * Return the total item count.
     * @returns {number}
     */
    getItemCount() {
        return this._items.length;
    }
    /**
     * Remove the scroll listener.
     */
    destroy() {
        if (this._scrollHandler !== null) {
            this._scrollTarget.removeEventListener('scroll', this._scrollHandler);
            this._scrollHandler = null;
        }
    }
}
exports.LazyTableBody = LazyTableBody;
