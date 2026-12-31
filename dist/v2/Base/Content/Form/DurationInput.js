"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DurationInput = exports.DurationUnit = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Widget_1 = require("../../Widget");
/**
 * Unit of a duration
 */
var DurationUnit;
(function (DurationUnit) {
    DurationUnit["ms"] = "ms";
    DurationUnit["s"] = "s";
    DurationUnit["min"] = "min";
    DurationUnit["h"] = "h";
    DurationUnit["d"] = "d";
})(DurationUnit || (exports.DurationUnit = DurationUnit = {}));
/**
 * DurationInput - a number with a unit (ms, seconds, minutes, hours, days) instead of a raw millisecond or second
 * count; the value is converted to the base unit. The unit starts as the largest one that divides the value.
 */
class DurationInput extends Widget_1.Widget {
    /**
     * milliseconds per unit
     */
    static MS = { ms: 1, s: 1000, min: 60_000, h: 3_600_000, d: 86_400_000 };
    /**
     * number input
     * @protected
     * @member {JQuery}
     */
    _number;
    /**
     * unit select
     * @protected
     * @member {JQuery}
     */
    _unit;
    /**
     * base unit
     * @protected
     * @member {string}
     */
    _base;
    /**
     * Constructor
     * @param {DurationInputOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div class="input-group"/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-duration-input'].concat(options.class);
        super(options);
        this._base = options.base ?? DurationUnit.s;
        const units = options.units ?? (this._base === DurationUnit.ms ? ['ms', 's', 'min', 'h', 'd'] : ['s', 'min', 'h', 'd']);
        this._number = jQuery('<input type="number" class="form-control" min="0" step="any"/>')
            .attr('placeholder', options.placeholder ?? '')
            .appendTo(this._element);
        this._unit = jQuery('<select class="form-select" style="max-width:9rem"/>').appendTo(this._element);
        for (const unit of units) {
            jQuery('<option/>').val(unit).text(DurationInput.unitLabel(unit)).appendTo(this._unit);
        }
        if (options.readOnly === true) {
            this._number.prop('readonly', true);
            this._unit.prop('disabled', true);
        }
        this.setValue(options.value ?? null);
    }
    /**
     * Name of a unit for people
     * @param {string} unit
     * @returns {string}
     */
    static unitLabel(unit) {
        switch (unit) {
            case DurationUnit.ms:
                return Lang_1.Lang.t('milliseconds');
            case DurationUnit.s:
                return Lang_1.Lang.t('seconds');
            case DurationUnit.min:
                return Lang_1.Lang.t('minutes');
            case DurationUnit.h:
                return Lang_1.Lang.t('hours');
            default:
                return Lang_1.Lang.t('days');
        }
    }
    /**
     * Largest unit that divides a value (in ms)
     * @param {number} ms
     * @param {string[]} units
     * @returns {string}
     */
    static bestUnit(ms, units) {
        let best = units[0] ?? DurationUnit.s;
        for (const unit of units) {
            const factor = DurationInput.MS[unit] ?? 1;
            if (ms !== 0 && ms % factor === 0 && factor >= (DurationInput.MS[best] ?? 1)) {
                best = unit;
            }
        }
        return best;
    }
    /**
     * Set the value (base unit)
     * @param {number|null} value
     */
    setValue(value) {
        if (value === null || !Number.isFinite(value)) {
            this._number.val('');
            this._unit.val(this._base === DurationUnit.ms ? DurationUnit.s : this._base);
            return;
        }
        const ms = value * (DurationInput.MS[this._base] ?? 1);
        const units = this._unit.find('option').toArray().map((o) => `${jQuery(o).val()}`);
        const unit = DurationInput.bestUnit(ms, units);
        this._unit.val(unit);
        this._number.val(ms / (DurationInput.MS[unit] ?? 1));
    }
    /**
     * Value in the base unit (undefined: empty); throws on a negative or invalid number
     * @returns {number|undefined}
     */
    getValue() {
        const text = `${this._number.val() ?? ''}`.trim();
        if (text === '') {
            return undefined;
        }
        const n = Number(text);
        if (!Number.isFinite(n) || n < 0) {
            throw new Error(Lang_1.Lang.t('a duration of 0 or more is expected'));
        }
        const ms = n * (DurationInput.MS[`${this._unit.val()}`] ?? 1);
        return Math.round(ms / (DurationInput.MS[this._base] ?? 1) * 1000) / 1000;
    }
}
exports.DurationInput = DurationInput;
