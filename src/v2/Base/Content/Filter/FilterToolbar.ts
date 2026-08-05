import {Widget, WidgetOptions} from '../../Widget.js';

/**
 * Free-text search matcher for a {@link FilterToolbar}.
 * @template T
 */
export type FilterToolbarSearchFn<T> = (item: T, term: string) => boolean;

/**
 * Called with the filtered subset whenever the toolbar re-applies.
 * @template T
 */
export type FilterToolbarChangeFn<T> = (filtered: T[]) => void;

/**
 * Formats the result counter text.
 */
export type FilterToolbarCounterFn = (visible: number, total: number) => string;

/**
 * A pluggable filter contributed to a {@link FilterToolbar}. `widget` is
 * rendered into the toolbar, `matches` decides per item, `bind` lets the filter
 * register a change hook that re-applies the toolbar, and `reset` is invoked by
 * the clear button.
 * @template T
 */
export type FilterToolbarFilter<T> = {

    /**
     * The control rendered into the toolbar.
     * @member {Widget}
     */
    widget: Widget;

    /**
     * Predicate deciding whether an item passes this filter.
     * @member {(item: T) => boolean}
     */
    matches: (item: T) => boolean;

    /**
     * Register a notify callback the filter calls on change.
     * @member {(notify: () => void) => void}
     */
    bind?: (notify: () => void) => void;

    /**
     * Reset the filter to its neutral state (called by the clear button).
     * @member {() => void}
     */
    reset?: () => void;
};

/**
 * FilterToolbar options
 * @template T
 */
export type FilterToolbarOptions<T> = WidgetOptions & {

    /**
     * Placeholder for the free-text search input. When omitted together with
     * `search`, no search input is rendered.
     * @member {string}
     */
    searchPlaceholder?: string;

    /**
     * Free-text matcher. Rendering the search input requires this.
     * @member {FilterToolbarSearchFn<T>}
     */
    search?: FilterToolbarSearchFn<T>;

    /**
     * Pluggable range/select/… filters rendered into the toolbar.
     * @member {FilterToolbarFilter<T>[]}
     */
    filters?: FilterToolbarFilter<T>[];

    /**
     * The dataset to filter.
     * @member {T[]}
     */
    items?: T[];

    /**
     * Called with the filtered subset after every apply.
     * @member {FilterToolbarChangeFn<T>}
     */
    onChange?: FilterToolbarChangeFn<T>;

    /**
     * Formats the result-counter text. Default: `${visible}/${total}`.
     * @member {FilterToolbarCounterFn}
     */
    counterFormat?: FilterToolbarCounterFn;

    /**
     * Render a clear button that resets search + all filters. Default: true.
     * @member {boolean}
     */
    clearButton?: boolean;

    /**
     * Title of the clear button. Default: 'Clear'.
     * @member {string}
     */
    clearButtonTitle?: string;
};

/**
 * FilterToolbar — a search box + pluggable filters + result counter that
 * filters an in-memory dataset and reports the subset.
 *
 * Domain-agnostic: the search matcher and each filter's `matches` predicate are
 * supplied by the caller, so the same toolbar drives any item type. Everything —
 * search, filters, items and callbacks — is passable through the constructor.
 * @template T
 */
export class FilterToolbar<T> extends Widget {

    /**
     * search input
     * @protected
     * @member {JQuery<HTMLInputElement>|null}
     */
    protected _search: JQuery<HTMLInputElement>|null = null;

    /**
     * result counter
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _counter: JQuery<HTMLSpanElement>;

    /**
     * search matcher
     * @protected
     * @member {FilterToolbarSearchFn<T>|null}
     */
    protected _searchFn: FilterToolbarSearchFn<T>|null = null;

    /**
     * registered filters
     * @protected
     * @member {FilterToolbarFilter<T>[]}
     */
    protected _filters: FilterToolbarFilter<T>[] = [];

    /**
     * full dataset
     * @protected
     * @member {T[]}
     */
    protected _items: T[] = [];

    /**
     * change callback
     * @protected
     * @member {FilterToolbarChangeFn<T>|null}
     */
    protected _onChange: FilterToolbarChangeFn<T>|null = null;

    /**
     * counter formatter
     * @protected
     * @member {FilterToolbarCounterFn}
     */
    protected _counterFormat: FilterToolbarCounterFn = (visible, total): string => `${visible}/${total}`;

    /**
     * Constructor
     * @param {FilterToolbarOptions<T>} opt
     */
    public constructor(opt?: FilterToolbarOptions<T>) {
        let options: FilterToolbarOptions<T> = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="d-flex flex-wrap align-items-center gap-2 mb-2"/>');

        super(options);

        if (options.counterFormat !== undefined) {
            this._counterFormat = options.counterFormat;
        }

        if (options.search !== undefined) {
            this._searchFn = options.search;

            this._search = jQuery<HTMLInputElement>(`<input type="text" class="form-control form-control-sm" style="max-width:320px;" placeholder="${options.searchPlaceholder ?? ''}"/>`).appendTo(this._element);
            this._search.on('input', (): void => {
                this.apply();
            });
        }

        if (options.filters !== undefined) {
            for (const filter of options.filters) {
                this.addFilter(filter);
            }
        }

        if (options.clearButton !== false) {
            const clear = jQuery<HTMLButtonElement>(`<button type="button" class="btn btn-default btn-sm">${options.clearButtonTitle ?? 'Clear'}</button>`).appendTo(this._element);
            clear.on('click', (): void => {
                this.clear();
            });
        }

        this._counter = jQuery<HTMLSpanElement>('<span class="text-muted small filter-toolbar-counter"/>').appendTo(this._element);

        if (options.onChange !== undefined) {
            this._onChange = options.onChange;
        }

        if (options.items !== undefined) {
            this._items = options.items;
        }

        this.apply();
    }

    /**
     * Register a filter, rendering its widget and wiring its change hook.
     * @param {FilterToolbarFilter<T>} filter
     */
    public addFilter(filter: FilterToolbarFilter<T>): void {
        this._filters.push(filter);
        this.append(filter.widget);

        if (filter.bind !== undefined) {
            filter.bind((): void => {
                this.apply();
            });
        }
    }

    /**
     * Replace the dataset and re-apply.
     * @param {T[]} items
     */
    public setItems(items: T[]): void {
        this._items = items;
        this.apply();
    }

    /**
     * Set the change callback.
     * @param {FilterToolbarChangeFn<T>} onChange
     */
    public setOnChange(onChange: FilterToolbarChangeFn<T>): void {
        this._onChange = onChange;
    }

    /**
     * Return the current filtered subset.
     * @returns {T[]}
     */
    public getFiltered(): T[] {
        const term = (this._search?.val()?.toString() ?? '').toLowerCase().trim();

        return this._items.filter((item): boolean => {
            if (this._searchFn !== null && term !== '' && !this._searchFn(item, term)) {
                return false;
            }

            for (const filter of this._filters) {
                if (!filter.matches(item)) {
                    return false;
                }
            }

            return true;
        });
    }

    /**
     * Recompute the filtered subset, update the counter and notify the callback.
     */
    public apply(): void {
        const filtered = this.getFiltered();

        this._counter.text(this._counterFormat(filtered.length, this._items.length));

        if (this._onChange !== null) {
            this._onChange(filtered);
        }
    }

    /**
     * Clear the search box and reset every filter, then re-apply.
     */
    public clear(): void {
        this._search?.val('');

        for (const filter of this._filters) {
            if (filter.reset !== undefined) {
                filter.reset();
            }
        }

        this.apply();
    }

}
