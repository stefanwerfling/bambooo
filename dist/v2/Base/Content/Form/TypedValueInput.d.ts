import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * Formats a typed value into the read-only display string.
 * @template T
 */
export type TypedValueFormatFn<T> = (value: T | null) => string;
/**
 * Change callback for a {@link TypedValueInput}.
 * @template T
 */
export type TypedValueChangeFn<T> = (value: T | null) => void;
/**
 * TypedValueInput options
 * @template T
 */
export type TypedValueInputOptions<T> = WidgetOptions & {
    /**
     * `name` attribute placed on the inner input (for identification).
     * @member {string}
     */
    name?: string;
    /**
     * Initial value.
     * @member {T|null}
     */
    value?: T | null;
    /**
     * Formats the value into the display string. Default: `-` for null, else
     * `JSON.stringify(value)`.
     * @member {TypedValueFormatFn<T>}
     */
    format?: TypedValueFormatFn<T>;
    /**
     * Called whenever the value changes.
     * @member {TypedValueChangeFn<T>}
     */
    onChange?: TypedValueChangeFn<T>;
};
/**
 * TypedValueInput — a read-only form field holding a typed value that is
 * serialized to a JSON string via {@link getValue}.
 *
 * The value is edited programmatically (or by a subclass such as
 * {@link PickerInput}); the visible input is always read-only and shows the
 * `format`ted value. Generalized from mwpa's LocationInput (typed JSON over a
 * bottom-border input).
 * @template T
 */
export declare class TypedValueInput<T> extends Widget {
    /**
     * inner read-only input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;
    /**
     * current typed value
     * @protected
     * @member {T|null}
     */
    protected _value: T | null;
    /**
     * display formatter
     * @protected
     * @member {TypedValueFormatFn<T>}
     */
    protected _format: TypedValueFormatFn<T>;
    /**
     * change callback
     * @protected
     * @member {TypedValueChangeFn<T>|null}
     */
    protected _onChange: TypedValueChangeFn<T> | null;
    /**
     * Constructor
     * @param {TypedValueInputOptions<T>} opt
     */
    constructor(opt?: TypedValueInputOptions<T>);
    /**
     * Set the value. A string is parsed as JSON; null/empty clears it.
     * @param {T|string|null} value
     */
    setValue(value: T | string | null): void;
    /**
     * Return the value as a JSON string.
     * @returns {string}
     */
    getValue(): string;
    /**
     * Return the typed value (or null).
     * @returns {T|null}
     */
    getTypedValue(): T | null;
    /**
     * Set the display formatter and repaint.
     * @param {TypedValueFormatFn<T>} format
     */
    setFormat(format: TypedValueFormatFn<T>): void;
    /**
     * Set the change callback.
     * @param {TypedValueChangeFn<T>} onChange
     */
    setOnChange(onChange: TypedValueChangeFn<T>): void;
    /**
     * Return the inner input element.
     * @returns {JQuery<HTMLInputElement>}
     */
    getInputElement(): JQuery<HTMLInputElement>;
    /**
     * Repaint the read-only input from the current value.
     * @protected
     */
    protected _render(): void;
}
