import { Widget, WidgetOptions } from '../../Widget';
/**
 * Unit of a duration
 */
export declare enum DurationUnit {
    ms = "ms",
    s = "s",
    min = "min",
    h = "h",
    d = "d"
}
/**
 * DurationInput options
 */
export type DurationInputOptions = WidgetOptions & {
    /**
     * value in the base unit (undefined / null: empty)
     */
    value?: number | null;
    /**
     * unit of the value, default seconds
     */
    base?: DurationUnit | `${DurationUnit}`;
    /**
     * units to choose from, default s, min, h, d (ms too with base ms)
     */
    units?: (DurationUnit | `${DurationUnit}`)[];
    readOnly?: boolean;
    placeholder?: string;
};
/**
 * DurationInput - a number with a unit (ms, seconds, minutes, hours, days) instead of a raw millisecond or second
 * count; the value is converted to the base unit. The unit starts as the largest one that divides the value.
 */
export declare class DurationInput extends Widget {
    /**
     * milliseconds per unit
     */
    static readonly MS: Readonly<Record<string, number>>;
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
    constructor(opt?: DurationInputOptions);
    /**
     * Name of a unit for people
     * @param {string} unit
     * @returns {string}
     */
    static unitLabel(unit: string): string;
    /**
     * Largest unit that divides a value (in ms)
     * @param {number} ms
     * @param {string[]} units
     * @returns {string}
     */
    static bestUnit(ms: number, units: string[]): string;
    /**
     * Set the value (base unit)
     * @param {number|null} value
     */
    setValue(value: number | null): void;
    /**
     * Value in the base unit (undefined: empty); throws on a negative or invalid number
     * @returns {number|undefined}
     */
    getValue(): number | undefined;
}
