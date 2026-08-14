"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TableWrapper = void 0;
const Widget_1 = require("../../Widget");
const Table_1 = require("./Table");
/**
 * TableWrapper object
 * @template T
 */
class TableWrapper extends Widget_1.Widget {
    /**
     * Table
     * @protected
     * @member {Table}
     */
    _table;
    /**
     * Sentinel
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _sentinel;
    /**
     * Observer
     * @protected
     * @member {IntersectionObserver}
     */
    _observer;
    /**
     * Page
     * @protected
     * @member {number}
     */
    _page = 0;
    /**
     * Loading
     * @protected
     * @member {boolean}
     */
    _loading = false;
    /**
     * Has more
     * @protected
     * @member {boolean}
     */
    _hasMore = true;
    /**
     * Loader
     * @protected
     * @member {TableDataLoader<T>}
     */
    _loader;
    /**
     * Renderer
     * @protected
     * @member {TableRowRenderer<T>}
     */
    _renderer;
    /**
     * Whether the wrapper sizes its own scroll height to the viewport.
     * @protected
     * @member {boolean}
     */
    _autoHeight = true;
    /**
     * Gap kept below the wrapper when `_autoHeight` is on.
     * @protected
     * @member {number}
     */
    _autoHeightBottomGap = 24;
    /**
     * Guards against running more than one height recalc per animation frame
     * while resize events stream in.
     * @protected
     * @member {boolean}
     */
    _autoHeightScheduled = false;
    /**
     * Window resize handler (bound once so it can be removed again). Recomputes
     * the wrapper height on the next frame; self-unregisters once the wrapper
     * has left the DOM so a re-rendered page does not leak listeners.
     * @protected
     */
    _onWindowResize = () => {
        if (this._autoHeightScheduled) {
            return;
        }
        this._autoHeightScheduled = true;
        window.requestAnimationFrame(() => {
            this._autoHeightScheduled = false;
            this._applyAutoHeight();
        });
    };
    /**
     * Constructor
     * @param {TableWrapperOptions<T>} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['table-wrapper'].concat(options.class);
        super(options);
        if (options.autoHeight !== undefined) {
            this._autoHeight = options.autoHeight;
        }
        if (options.autoHeightBottomGap !== undefined) {
            this._autoHeightBottomGap = options.autoHeightBottomGap;
        }
        this._table = new Table_1.Table(options.tableOptions ?? {});
        this._table.appendTo(this._element);
        this._sentinel = jQuery('<div class="table-sentinel" style="height:1px"></div>').appendTo(this._element);
        this._initObserver();
        if (this._autoHeight) {
            // The scroll container owns its own overflow + height so it does not
            // depend on a hard-coded CSS `max-height`. Height is set once the
            // element is in the DOM (see appendTo) and kept in sync on resize.
            this._element.css('overflow-y', 'auto');
            window.addEventListener('resize', this._onWindowResize);
        }
        if (options.loader !== undefined && options.renderer !== undefined) {
            this.setDataSource(options.loader, options.renderer);
        }
    }
    /**
     * Append to a parent and, once mounted, size the scroll height to the
     * viewport. Measuring here (not in the constructor) means the element is
     * already in the DOM, so its real top offset is known.
     * @param {Component|JQuery|string} telement
     */
    appendTo(telement) {
        super.appendTo(telement);
        if (this._autoHeight) {
            window.requestAnimationFrame(() => this._applyAutoHeight());
        }
    }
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
    _applyAutoHeight() {
        if (!this._autoHeight) {
            return;
        }
        const el = this._element[0];
        if (!el || !el.isConnected) {
            window.removeEventListener('resize', this._onWindowResize);
            return;
        }
        const top = el.getBoundingClientRect().top;
        let height = Math.max(120, Math.round(window.innerHeight - top - this._autoHeightBottomGap));
        this._element.css('max-height', `${height}px`);
        // Reading scrollHeight forces a synchronous reflow, so the overflow we
        // read reflects the max-height just set.
        const overflow = TableWrapper._nearestScrollOverflow(el);
        if (overflow > 0) {
            height = Math.max(120, height - overflow);
            this._element.css('max-height', `${height}px`);
        }
    }
    /**
     * Return by how many px the wrapper's nearest scrolling ancestor (or, if
     * none scrolls, the page) exceeds its own client height — i.e. the size of
     * the unwanted outer scrollbar. 0 when nothing overflows.
     * @param {HTMLElement} el
     * @protected
     * @returns {number}
     */
    static _nearestScrollOverflow(el) {
        let node = el.parentElement;
        while (node) {
            const style = window.getComputedStyle(node);
            if ((style.overflowY === 'auto' || style.overflowY === 'scroll') &&
                node.scrollHeight > node.clientHeight + 1) {
                return node.scrollHeight - node.clientHeight;
            }
            node = node.parentElement;
        }
        const doc = document.documentElement;
        return Math.max(0, doc.scrollHeight - doc.clientHeight);
    }
    /**
     * Init observer
     * @protected
     */
    _initObserver() {
        this._observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    this._tryLoad().then();
                }
            });
        }, {
            root: null,
            rootMargin: '200px',
            threshold: 0
        });
        this._observer.observe(this._sentinel[0]);
    }
    /**
     * Set data source
     * @param {TableDataLoader<T>} loader
     * @param {TableRowRenderer<T>} renderer
     * @param {boolean} reset
     */
    setDataSource(loader, renderer, reset = true) {
        this._loader = loader;
        this._renderer = renderer;
        if (reset) {
            this.reset().then();
        }
        else {
            this._tryLoad().then();
        }
    }
    /**
     * Reset
     * @returns {Promise<void>}
     */
    async reset() {
        this._page = 0;
        this._hasMore = true;
        this._loading = false;
        this._table.getTbody().empty();
        await this._loadNext();
        this._observer?.unobserve(this._sentinel[0]);
        this._observer?.observe(this._sentinel[0]);
        // Layout above the wrapper may have shifted between renders (e.g. a card
        // header that grew), so re-measure the available height after a reset.
        if (this._autoHeight) {
            window.requestAnimationFrame(() => this._applyAutoHeight());
        }
    }
    /**
     * Try load
     * @protected
     * @returns {Promise<void>}
     */
    async _tryLoad() {
        if (!this._loading && this._hasMore) {
            await this._loadNext();
        }
    }
    /**
     * Load next
     * @protected
     * @returns {Promise<void>}
     */
    async _loadNext() {
        if (this._loading || !this._hasMore || !this._loader || !this._renderer) {
            return;
        }
        this._loading = true;
        try {
            const data = await this._loader(this._page);
            if (!data || data.length === 0) {
                this._hasMore = false;
                return;
            }
            for (const item of data) {
                this._renderer(this._table, item);
            }
            this._page++;
        }
        finally {
            this._loading = false;
        }
    }
    /**
     * Return table
     * @returns {Table}
     */
    getTable() {
        return this._table;
    }
}
exports.TableWrapper = TableWrapper;
