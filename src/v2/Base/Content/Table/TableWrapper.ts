import {Widget, WidgetOptions} from '../../Widget';
import {Table, TableStyleOptions} from './Table';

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
export class TableWrapper<T> extends Widget {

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
    protected _page: number = 0;

    /**
     * Loading
     * @protected
     * @member {boolean}
     */
    protected _loading: boolean = false;

    /**
     * Has more
     * @protected
     * @member {boolean}
     */
    protected _hasMore: boolean = true;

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
    protected _autoHeight: boolean = true;

    /**
     * Gap kept below the wrapper when `_autoHeight` is on.
     * @protected
     * @member {number}
     */
    protected _autoHeightBottomGap: number = 24;

    /**
     * Guards against running more than one height recalc per animation frame
     * while resize events stream in.
     * @protected
     * @member {boolean}
     */
    protected _autoHeightScheduled: boolean = false;

    /**
     * Window resize handler (bound once so it can be removed again). Recomputes
     * the wrapper height on the next frame; self-unregisters once the wrapper
     * has left the DOM so a re-rendered page does not leak listeners.
     * @protected
     */
    protected _onWindowResize: () => void = (): void => {
        if (this._autoHeightScheduled) {
            return;
        }

        this._autoHeightScheduled = true;

        window.requestAnimationFrame((): void => {
            this._autoHeightScheduled = false;
            this._applyAutoHeight();
        });
    };

    /**
     * Constructor
     * @param {TableWrapperOptions<T>} opt
     */
    public constructor(opt?: TableWrapperOptions<T>) {
        let options: TableWrapperOptions<T> = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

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

        this._table = new Table(options.tableOptions ?? {});
        this._table.appendTo(this._element);

        this._sentinel = jQuery<HTMLDivElement>('<div class="table-sentinel" style="height:1px"></div>').appendTo(this._element);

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
    public override appendTo(telement: Parameters<Widget['appendTo']>[0]): void {
        super.appendTo(telement);

        if (this._autoHeight) {
            window.requestAnimationFrame((): void => this._applyAutoHeight());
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
    protected _applyAutoHeight(): void {
        if (!this._autoHeight) {
            return;
        }

        const el = this._element[0] as HTMLElement | undefined;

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
    protected static _nearestScrollOverflow(el: HTMLElement): number {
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
    protected _initObserver(): void {
        this._observer = new IntersectionObserver((entries): void => {
            entries.forEach((entry): void => {
                if (entry.isIntersecting) {
                    this._tryLoad().then();
                }
            });
        },
        {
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
    public setDataSource(
        loader: TableDataLoader<T>,
        renderer: TableRowRenderer<T>,
        reset: boolean = true
    ): void {
        this._loader = loader;
        this._renderer = renderer;

        if (reset) {
            this.reset().then();
        } else {
            this._tryLoad().then();
        }
    }

    /**
     * Reset
     * @returns {Promise<void>}
     */
    public async reset(): Promise<void> {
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
            window.requestAnimationFrame((): void => this._applyAutoHeight());
        }
    }

    /**
     * Try load
     * @protected
     * @returns {Promise<void>}
     */
    protected async _tryLoad(): Promise<void> {
        if (!this._loading && this._hasMore) {
            await this._loadNext();
        }
    }

    /**
     * Load next
     * @protected
     * @returns {Promise<void>}
     */
    protected async _loadNext(): Promise<void> {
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
        } finally {
            this._loading = false;
        }
    }

    /**
     * Return table
     * @returns {Table}
     */
    public getTable(): Table {
        return this._table;
    }

}
