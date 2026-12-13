import {Widget, WidgetOptions} from '../../Widget.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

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
export class RangeFilter extends Widget {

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
    protected _onChange: RangeFilterChangeFn|null = null;

    /**
     * Constructor
     * @param {RangeFilterOptions} opt
     */
    public constructor(opt?: RangeFilterOptions) {
        let options: RangeFilterOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="d-flex align-items-center gap-1"/>');

        super(options);

        if (options.label !== undefined) {
            jQuery(`<span class="text-muted small me-1">${UtilHtml.escape(options.label)}</span>`).appendTo(this._element);
        }

        const attrs = this._boundAttrs(options);

        this._min = jQuery<HTMLInputElement>(`<input type="number" class="form-control form-control-sm" style="width:80px;" placeholder="${UtilHtml.escape(options.placeholderMin ?? 'min')}"${attrs}/>`).appendTo(this._element);
        this._max = jQuery<HTMLInputElement>(`<input type="number" class="form-control form-control-sm" style="width:80px;" placeholder="${UtilHtml.escape(options.placeholderMax ?? 'max')}"${attrs}/>`).appendTo(this._element);

        if (options.valueMin !== undefined) {
            this._min.val(options.valueMin);
        }

        if (options.valueMax !== undefined) {
            this._max.val(options.valueMax);
        }

        if (options.onChange !== undefined) {
            this.setOnChange(options.onChange);
        }

        const trigger = (): void => {
            if (this._onChange !== null) {
                this._onChange();
            }
        };

        this._min.on('input', trigger);
        this._max.on('input', trigger);
    }

    /**
     * Build the shared `min`/`max`/`step` attribute string for the inputs.
     * @param {RangeFilterOptions} options
     * @protected
     * @returns {string}
     */
    protected _boundAttrs(options: RangeFilterOptions): string {
        let attrs = '';

        if (options.min !== undefined) {
            attrs += ` min="${options.min}"`;
        }

        if (options.max !== undefined) {
            attrs += ` max="${options.max}"`;
        }

        if (options.step !== undefined) {
            attrs += ` step="${options.step}"`;
        }

        return attrs;
    }

    /**
     * Parse an input's numeric value, or null when empty/invalid.
     * @param {JQuery<HTMLInputElement>} input
     * @protected
     * @returns {number|null}
     */
    protected _parse(input: JQuery<HTMLInputElement>): number|null {
        const raw = input.val();

        if (raw === undefined || raw === null || `${raw}`.trim() === '') {
            return null;
        }

        const num = Number(raw);

        return isNaN(num) ? null : num;
    }

    /**
     * Return the current lower bound, or null when unset.
     * @returns {number|null}
     */
    public getMin(): number|null {
        return this._parse(this._min);
    }

    /**
     * Return the current upper bound, or null when unset.
     * @returns {number|null}
     */
    public getMax(): number|null {
        return this._parse(this._max);
    }

    /**
     * Test whether a value falls inside the current range. An unset bound is
     * open; when both bounds are unset every value passes. A missing/NaN value
     * fails as soon as any bound is set.
     * @param {number|null|undefined} value
     * @returns {boolean}
     */
    public matches(value: number|null|undefined): boolean {
        const min = this.getMin();
        const max = this.getMax();

        if (min === null && max === null) {
            return true;
        }

        if (value === null || value === undefined || isNaN(value)) {
            return false;
        }

        if (min !== null && value < min) {
            return false;
        }

        if (max !== null && value > max) {
            return false;
        }

        return true;
    }

    /**
     * Set the change callback.
     * @param {RangeFilterChangeFn} onChange
     */
    public setOnChange(onChange: RangeFilterChangeFn): void {
        this._onChange = onChange;
    }

    /**
     * Clear both bounds (does not fire the change callback).
     */
    public clear(): void {
        this._min.val('');
        this._max.val('');
    }

}
