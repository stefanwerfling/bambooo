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
        this._table = new Table_1.Table(options.tableOptions ?? {});
        this._table.appendTo(this._element);
        this._sentinel = jQuery('<div class="table-sentinel" style="height:1px"></div>').appendTo(this._element);
        this._initObserver();
        if (options.loader !== undefined && options.renderer !== undefined) {
            this.setDataSource(options.loader, options.renderer);
        }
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
