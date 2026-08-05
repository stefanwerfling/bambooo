import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * Change callback for a {@link RangeFilter}.
 */
export type RangeFilterChangeFn = () => void;
/**
 * RangeFilter options
 */
export type RangeFilterOptions = WidgetOptions & {
    /**
     * Optional label rendered before the two inputs.
     * @member {string}
     */
    label?: string;
    /**
     * `min` attribute for both number inputs.
     * @member {number}
     */
    min?: number;
    /**
     * `max` attribute for both number inputs.
     * @member {number}
     */
    max?: number;
    /**
     * `step` attribute for both number inputs.
     * @member {number}
     */
    step?: number;
    /**
     * Placeholder for the lower-bound input. Default: 'min'.
     * @member {string}
     */
    placeholderMin?: string;
    /**
     * Placeholder for the upper-bound input. Default: 'max'.
     * @member {string}
     */
    placeholderMax?: string;
    /**
     * Initial lower-bound value.
     * @member {number}
     */
    valueMin?: number;
    /**
     * Initial upper-bound value.
     * @member {number}
     */
    valueMax?: number;
    /**
     * Called whenever either bound changes.
     * @member {RangeFilterChangeFn}
     */
    onChange?: RangeFilterChangeFn;
};
/**
 * RangeFilter — a min/max numeric-range control.
 *
 * Renders two Bootstrap number inputs (optionally preceded by a label) and
 * exposes {@link matches} so it can drive a {@link FilterToolbar} filter without
 * knowing anything about the domain object it filters.
 */
export declare class RangeFilter extends Widget {
    /**
     * lower-bound input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _min: JQuery<HTMLInputElement>;
    /**
     * upper-bound input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _max: JQuery<HTMLInputElement>;
    /**
     * change callback
     * @protected
     * @member {RangeFilterChangeFn|null}
     */
    protected _onChange: RangeFilterChangeFn | null;
    /**
     * Constructor
     * @param {RangeFilterOptions} opt
     */
    constructor(opt?: RangeFilterOptions);
    /**
     * Build the shared `min`/`max`/`step` attribute string for the inputs.
     * @param {RangeFilterOptions} options
     * @protected
     * @returns {string}
     */
    protected _boundAttrs(options: RangeFilterOptions): string;
    /**
     * Parse an input's numeric value, or null when empty/invalid.
     * @param {JQuery<HTMLInputElement>} input
     * @protected
     * @returns {number|null}
     */
    protected _parse(input: JQuery<HTMLInputElement>): number | null;
    /**
     * Return the current lower bound, or null when unset.
     * @returns {number|null}
     */
    getMin(): number | null;
    /**
     * Return the current upper bound, or null when unset.
     * @returns {number|null}
     */
    getMax(): number | null;
    /**
     * Test whether a value falls inside the current range. An unset bound is
     * open; when both bounds are unset every value passes. A missing/NaN value
     * fails as soon as any bound is set.
     * @param {number|null|undefined} value
     * @returns {boolean}
     */
    matches(value: number | null | undefined): boolean;
    /**
     * Set the change callback.
     * @param {RangeFilterChangeFn} onChange
     */
    setOnChange(onChange: RangeFilterChangeFn): void;
    /**
     * Clear both bounds (does not fire the change callback).
     */
    clear(): void;
}
