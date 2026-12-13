"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PickerInput = void 0;
const TypedValueInput_js_1 = require("./TypedValueInput.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * PickerInput — a {@link TypedValueInput} plus an "open picker" button.
 *
 * The read-only display shows the current value; the value can only be changed
 * through the picker the parent wires via {@link setOnRequestPicker} (or the
 * `onRequest` option). Domain-free: the picker itself and the value type are
 * supplied by the caller. Generalized from mwpa's LocationPickerInput.
 * @template T
 */
class PickerInput extends TypedValueInput_js_1.TypedValueInput {
    /**
     * picker button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    _button;
    /**
     * picker request handler
     * @protected
     * @member {PickerRequestFn<T>|null}
     */
    _onRequest = null;
    /**
     * read-only state
     * @protected
     * @member {boolean}
     */
    _readOnly = false;
    /**
     * Constructor
     * @param {PickerInputOptions<T>} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        super(options);
        const icon = options.buttonIcon ?? 'fa-ellipsis-h';
        const title = options.buttonTitle !== undefined ? ` title="${UtilHtml_js_1.UtilHtml.escape(options.buttonTitle)}"` : '';
        this._button = jQuery(`<button class="btn btn-default" type="button" tabindex="-1"${title}><i class="fa ${icon}"></i></button>`).appendTo(this._element);
        this._button.on('click', () => {
            if (this._readOnly || this._onRequest === null) {
                return;
            }
            this._onRequest(this._value, (value) => {
                this.setValue(value);
            });
        });
        if (options.onRequest !== undefined) {
            this.setOnRequestPicker(options.onRequest);
        }
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * Set the picker request handler.
     * @param {PickerRequestFn<T>} onRequest
     */
    setOnRequestPicker(onRequest) {
        this._onRequest = onRequest;
    }
    /**
     * Set the read-only state (disables the picker button).
     * @param {boolean} readOnly
     */
    setReadOnly(readOnly) {
        this._readOnly = readOnly;
        this._button.prop('disabled', readOnly);
    }
    /**
     * Return the picker button element.
     * @returns {JQuery<HTMLButtonElement>}
     */
    getButtonElement() {
        return this._button;
    }
}
exports.PickerInput = PickerInput;
