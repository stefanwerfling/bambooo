"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterToolbar = void 0;
const Widget_js_1 = require("../../Widget.js");
/**
 * FilterToolbar — a search box + pluggable filters + result counter that
 * filters an in-memory dataset and reports the subset.
 *
 * Domain-agnostic: the search matcher and each filter's `matches` predicate are
 * supplied by the caller, so the same toolbar drives any item type. Everything —
 * search, filters, items and callbacks — is passable through the constructor.
 * @template T
 */
class FilterToolbar extends Widget_js_1.Widget {
    /**
     * search input
     * @protected
     * @member {JQuery<HTMLInputElement>|null}
     */
    _search = null;
    /**
     * result counter
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    _counter;
    /**
     * search matcher
     * @protected
     * @member {FilterToolbarSearchFn<T>|null}
     */
    _searchFn = null;
    /**
     * registered filters
     * @protected
     * @member {FilterToolbarFilter<T>[]}
     */
    _filters = [];
    /**
     * full dataset
     * @protected
     * @member {T[]}
     */
    _items = [];
    /**
     * change callback
     * @protected
     * @member {FilterToolbarChangeFn<T>|null}
     */
    _onChange = null;
    /**
     * counter formatter
     * @protected
     * @member {FilterToolbarCounterFn}
     */
    _counterFormat = (visible, total) => `${visible}/${total}`;
    /**
     * Constructor
     * @param {FilterToolbarOptions<T>} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="d-flex flex-wrap align-items-center gap-2 mb-2"/>');
        super(options);
        if (options.counterFormat !== undefined) {
            this._counterFormat = options.counterFormat;
        }
        if (options.search !== undefined) {
            this._searchFn = options.search;
            this._search = jQuery(`<input type="text" class="form-control form-control-sm" style="max-width:320px;" placeholder="${options.searchPlaceholder ?? ''}"/>`).appendTo(this._element);
            this._search.on('input', () => {
                this.apply();
            });
        }
        if (options.filters !== undefined) {
            for (const filter of options.filters) {
                this.addFilter(filter);
            }
        }
        if (options.clearButton !== false) {
            const clear = jQuery(`<button type="button" class="btn btn-default btn-sm">${options.clearButtonTitle ?? 'Clear'}</button>`).appendTo(this._element);
            clear.on('click', () => {
                this.clear();
            });
        }
        this._counter = jQuery('<span class="text-muted small filter-toolbar-counter"/>').appendTo(this._element);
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
    addFilter(filter) {
        this._filters.push(filter);
        this.append(filter.widget);
        if (filter.bind !== undefined) {
            filter.bind(() => {
                this.apply();
            });
        }
    }
    /**
     * Replace the dataset and re-apply.
     * @param {T[]} items
     */
    setItems(items) {
        this._items = items;
        this.apply();
    }
    /**
     * Set the change callback.
     * @param {FilterToolbarChangeFn<T>} onChange
     */
    setOnChange(onChange) {
        this._onChange = onChange;
    }
    /**
     * Return the current filtered subset.
     * @returns {T[]}
     */
    getFiltered() {
        const term = (this._search?.val()?.toString() ?? '').toLowerCase().trim();
        return this._items.filter((item) => {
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
    apply() {
        const filtered = this.getFiltered();
        this._counter.text(this._counterFormat(filtered.length, this._items.length));
        if (this._onChange !== null) {
            this._onChange(filtered);
        }
    }
    /**
     * Clear the search box and reset every filter, then re-apply.
     */
    clear() {
        this._search?.val('');
        for (const filter of this._filters) {
            if (filter.reset !== undefined) {
                filter.reset();
            }
        }
        this.apply();
    }
}
exports.FilterToolbar = FilterToolbar;
