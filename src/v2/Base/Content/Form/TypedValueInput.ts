import {Widget, WidgetOptions} from '../../Widget.js';

/**
 * Formats a typed value into the read-only display string.
 * @template T
 */
export type TypedValueFormatFn<T> = (value: T|null) => string;

/**
 * Change callback for a {@link TypedValueInput}.
 * @template T
 */
export type TypedValueChangeFn<T> = (value: T|null) => void;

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
    value?: T|null;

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
export class TypedValueInput<T> extends Widget {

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
    protected _value: T|null = null;

    /**
     * display formatter
     * @protected
     * @member {TypedValueFormatFn<T>}
     */
    protected _format: TypedValueFormatFn<T> = (value): string => value === null ? '-' : JSON.stringify(value);

    /**
     * change callback
     * @protected
     * @member {TypedValueChangeFn<T>|null}
     */
    protected _onChange: TypedValueChangeFn<T>|null = null;

    /**
     * Constructor
     * @param {TypedValueInputOptions<T>} opt
     */
    public constructor(opt?: TypedValueInputOptions<T>) {
        let options: TypedValueInputOptions<T> = {};

        if (opt) {
            options = opt;
        }

        // the name belongs on the inner input, not the input-group root
        const fieldName = options.name;
        delete options.name;

        options.element = jQuery<HTMLDivElement>('<div class="input-group input-group-sm"/>');

        super(options);

        this._input = jQuery<HTMLInputElement>('<input type="text" class="form-control form-control-sm" readonly/>').appendTo(this._element);

        if (fieldName !== undefined) {
            this._input.attr('name', fieldName);
        }

        if (options.format !== undefined) {
            this._format = options.format;
        }

        if (options.onChange !== undefined) {
            this._onChange = options.onChange;
        }

        if (options.value !== undefined) {
            this._value = options.value;
        }

        this._render();
    }

    /**
     * Set the value. A string is parsed as JSON; null/empty clears it.
     * @param {T|string|null} value
     */
    public setValue(value: T|string|null): void {
        if (value === null || value === '') {
            this._value = null;
        } else if (typeof value === 'string') {
            try {
                this._value = JSON.parse(value) as T;
            } catch (e) {
                this._value = null;
            }
        } else {
            this._value = value;
        }

        this._render();

        if (this._onChange !== null) {
            this._onChange(this._value);
        }
    }

    /**
     * Return the value as a JSON string.
     * @returns {string}
     */
    public getValue(): string {
        return JSON.stringify(this._value);
    }

    /**
     * Return the typed value (or null).
     * @returns {T|null}
     */
    public getTypedValue(): T|null {
        return this._value;
    }

    /**
     * Set the display formatter and repaint.
     * @param {TypedValueFormatFn<T>} format
     */
    public setFormat(format: TypedValueFormatFn<T>): void {
        this._format = format;
        this._render();
    }

    /**
     * Set the change callback.
     * @param {TypedValueChangeFn<T>} onChange
     */
    public setOnChange(onChange: TypedValueChangeFn<T>): void {
        this._onChange = onChange;
    }

    /**
     * Return the inner input element.
     * @returns {JQuery<HTMLInputElement>}
     */
    public getInputElement(): JQuery<HTMLInputElement> {
        return this._input;
    }

    /**
     * Repaint the read-only input from the current value.
     * @protected
     */
    protected _render(): void {
        this._input.val(this._format(this._value));
    }

}
