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

        this._table = new Table(options.tableOptions ?? {});
        this._table.appendTo(this._element);

        this._sentinel = jQuery<HTMLDivElement>('<div class="table-sentinel" style="height:1px"></div>').appendTo(this._element);

        this._initObserver();

        if (options.loader !== undefined && options.renderer !== undefined) {
            this.setDataSource(options.loader, options.renderer);
        }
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
