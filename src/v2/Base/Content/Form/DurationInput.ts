import {Lang} from '../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Unit of a duration
 */
export enum DurationUnit {
    ms = 'ms',
    s = 's',
    min = 'min',
    h = 'h',
    d = 'd'
}

/**
 * DurationInput options
 */
export type DurationInputOptions = WidgetOptions & {

    /**
     * value in the base unit (undefined / null: empty)
     */
    value?: number|null;

    /**
     * unit of the value, default seconds
     */
    base?: DurationUnit|`${DurationUnit}`;

    /**
     * units to choose from, default s, min, h, d (ms too with base ms)
     */
    units?: (DurationUnit|`${DurationUnit}`)[];
    readOnly?: boolean;
    placeholder?: string;
};

/**
 * DurationInput - a number with a unit (ms, seconds, minutes, hours, days) instead of a raw millisecond or second
 * count; the value is converted to the base unit. The unit starts as the largest one that divides the value.
 */
export class DurationInput extends Widget {

    /**
     * milliseconds per unit
     */
    public static readonly MS: Readonly<Record<string, number>> = {ms: 1, s: 1000, min: 60_000, h: 3_600_000, d: 86_400_000};

    /**
     * number input
     * @protected
     * @member {JQuery}
     */
    protected _number: JQuery;

    /**
     * unit select
     * @protected
     * @member {JQuery}
     */
    protected _unit: JQuery;

    /**
     * base unit
     * @protected
     * @member {string}
     */
    protected _base: string;

    /**
     * Constructor
     * @param {DurationInputOptions} opt
     */
    public constructor(opt?: DurationInputOptions) {
        const options: DurationInputOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div class="input-group"/>');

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
    public static unitLabel(unit: string): string {
        switch (unit) {
            case DurationUnit.ms:
                return Lang.t('milliseconds');

            case DurationUnit.s:
                return Lang.t('seconds');

            case DurationUnit.min:
                return Lang.t('minutes');

            case DurationUnit.h:
                return Lang.t('hours');

            default:
                return Lang.t('days');
        }
    }

    /**
     * Largest unit that divides a value (in ms)
     * @param {number} ms
     * @param {string[]} units
     * @returns {string}
     */
    public static bestUnit(ms: number, units: string[]): string {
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
    public setValue(value: number|null): void {
        if (value === null || !Number.isFinite(value)) {
            this._number.val('');
            this._unit.val(this._base === DurationUnit.ms ? DurationUnit.s : this._base);
            return;
        }

        const ms = value * (DurationInput.MS[this._base] ?? 1);
        const units = this._unit.find('option').toArray().map((o: HTMLElement): string => `${jQuery(o).val()}`);
        const unit = DurationInput.bestUnit(ms, units);

        this._unit.val(unit);
        this._number.val(ms / (DurationInput.MS[unit] ?? 1));
    }

    /**
     * Value in the base unit (undefined: empty); throws on a negative or invalid number
     * @returns {number|undefined}
     */
    public getValue(): number|undefined {
        const text = `${this._number.val() ?? ''}`.trim();

        if (text === '') {
            return undefined;
        }

        const n = Number(text);

        if (!Number.isFinite(n) || n < 0) {
            throw new Error(Lang.t('a duration of 0 or more is expected'));
        }

        const ms = n * (DurationInput.MS[`${this._unit.val()}`] ?? 1);

        return Math.round(ms / (DurationInput.MS[this._base] ?? 1) * 1000) / 1000;
    }

}
