import { Widget, WidgetOptions } from '../../Widget.js';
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
export declare class FilterToolbar<T> extends Widget {
    /**
     * search input
     * @protected
     * @member {JQuery<HTMLInputElement>|null}
     */
    protected _search: JQuery<HTMLInputElement> | null;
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
    protected _searchFn: FilterToolbarSearchFn<T> | null;
    /**
     * registered filters
     * @protected
     * @member {FilterToolbarFilter<T>[]}
     */
    protected _filters: FilterToolbarFilter<T>[];
    /**
     * full dataset
     * @protected
     * @member {T[]}
     */
    protected _items: T[];
    /**
     * change callback
     * @protected
     * @member {FilterToolbarChangeFn<T>|null}
     */
    protected _onChange: FilterToolbarChangeFn<T> | null;
    /**
     * counter formatter
     * @protected
     * @member {FilterToolbarCounterFn}
     */
    protected _counterFormat: FilterToolbarCounterFn;
    /**
     * Constructor
     * @param {FilterToolbarOptions<T>} opt
     */
    constructor(opt?: FilterToolbarOptions<T>);
    /**
     * Register a filter, rendering its widget and wiring its change hook.
     * @param {FilterToolbarFilter<T>} filter
     */
    addFilter(filter: FilterToolbarFilter<T>): void;
    /**
     * Replace the dataset and re-apply.
     * @param {T[]} items
     */
    setItems(items: T[]): void;
    /**
     * Set the change callback.
     * @param {FilterToolbarChangeFn<T>} onChange
     */
    setOnChange(onChange: FilterToolbarChangeFn<T>): void;
    /**
     * Return the current filtered subset.
     * @returns {T[]}
     */
    getFiltered(): T[];
    /**
     * Recompute the filtered subset, update the counter and notify the callback.
     */
    apply(): void;
    /**
     * Clear the search box and reset every filter, then re-apply.
     */
    clear(): void;
}
