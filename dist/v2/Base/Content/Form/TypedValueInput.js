"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypedValueInput = void 0;
const Widget_js_1 = require("../../Widget.js");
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
class TypedValueInput extends Widget_js_1.Widget {
    /**
     * inner read-only input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _input;
    /**
     * current typed value
     * @protected
     * @member {T|null}
     */
    _value = null;
    /**
     * display formatter
     * @protected
     * @member {TypedValueFormatFn<T>}
     */
    _format = (value) => value === null ? '-' : JSON.stringify(value);
    /**
     * change callback
     * @protected
     * @member {TypedValueChangeFn<T>|null}
     */
    _onChange = null;
    /**
     * Constructor
     * @param {TypedValueInputOptions<T>} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        // the name belongs on the inner input, not the input-group root
        const fieldName = options.name;
        delete options.name;
        options.element = jQuery('<div class="input-group input-group-sm"/>');
        super(options);
        this._input = jQuery('<input type="text" class="form-control form-control-sm" readonly/>').appendTo(this._element);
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
    setValue(value) {
        if (value === null || value === '') {
            this._value = null;
        }
        else if (typeof value === 'string') {
            try {
                this._value = JSON.parse(value);
            }
            catch (e) {
                this._value = null;
            }
        }
        else {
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
    getValue() {
        return JSON.stringify(this._value);
    }
    /**
     * Return the typed value (or null).
     * @returns {T|null}
     */
    getTypedValue() {
        return this._value;
    }
    /**
     * Set the display formatter and repaint.
     * @param {TypedValueFormatFn<T>} format
     */
    setFormat(format) {
        this._format = format;
        this._render();
    }
    /**
     * Set the change callback.
     * @param {TypedValueChangeFn<T>} onChange
     */
    setOnChange(onChange) {
        this._onChange = onChange;
    }
    /**
     * Return the inner input element.
     * @returns {JQuery<HTMLInputElement>}
     */
    getInputElement() {
        return this._input;
    }
    /**
     * Repaint the read-only input from the current value.
     * @protected
     */
    _render() {
        this._input.val(this._format(this._value));
    }
}
exports.TypedValueInput = TypedValueInput;
