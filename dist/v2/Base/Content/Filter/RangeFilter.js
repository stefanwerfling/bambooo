"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RangeFilter = void 0;
const Widget_js_1 = require("../../Widget.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * RangeFilter — a min/max numeric-range control.
 *
 * Renders two Bootstrap number inputs (optionally preceded by a label) and
 * exposes {@link matches} so it can drive a {@link FilterToolbar} filter without
 * knowing anything about the domain object it filters.
 */
class RangeFilter extends Widget_js_1.Widget {
    /**
     * lower-bound input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _min;
    /**
     * upper-bound input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _max;
    /**
     * change callback
     * @protected
     * @member {RangeFilterChangeFn|null}
     */
    _onChange = null;
    /**
     * Constructor
     * @param {RangeFilterOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="d-flex align-items-center gap-1"/>');
        super(options);
        if (options.label !== undefined) {
            jQuery(`<span class="text-muted small me-1">${UtilHtml_js_1.UtilHtml.escape(options.label)}</span>`).appendTo(this._element);
        }
        const attrs = this._boundAttrs(options);
        this._min = jQuery(`<input type="number" class="form-control form-control-sm" style="width:80px;" placeholder="${UtilHtml_js_1.UtilHtml.escape(options.placeholderMin ?? 'min')}"${attrs}/>`).appendTo(this._element);
        this._max = jQuery(`<input type="number" class="form-control form-control-sm" style="width:80px;" placeholder="${UtilHtml_js_1.UtilHtml.escape(options.placeholderMax ?? 'max')}"${attrs}/>`).appendTo(this._element);
        if (options.valueMin !== undefined) {
            this._min.val(options.valueMin);
        }
        if (options.valueMax !== undefined) {
            this._max.val(options.valueMax);
        }
        if (options.onChange !== undefined) {
            this.setOnChange(options.onChange);
        }
        const trigger = () => {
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
    _boundAttrs(options) {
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
    _parse(input) {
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
    getMin() {
        return this._parse(this._min);
    }
    /**
     * Return the current upper bound, or null when unset.
     * @returns {number|null}
     */
    getMax() {
        return this._parse(this._max);
    }
    /**
     * Test whether a value falls inside the current range. An unset bound is
     * open; when both bounds are unset every value passes. A missing/NaN value
     * fails as soon as any bound is set.
     * @param {number|null|undefined} value
     * @returns {boolean}
     */
    matches(value) {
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
    setOnChange(onChange) {
        this._onChange = onChange;
    }
    /**
     * Clear both bounds (does not fire the change callback).
     */
    clear() {
        this._min.val('');
        this._max.val('');
    }
}
exports.RangeFilter = RangeFilter;
