"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioInput = void 0;
const Widget_1 = require("../../Widget");
/**
 * RadioInput object
 */
class RadioInput extends Widget_1.Widget {
    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _inputRadio;
    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _input;
    /**
     * Constructor
     * @param {RadioInputOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<div class="input-group" />');
        super(options);
        const checked = options.checked ?? false;
        const inputValue = options.inputValue ?? '';
        // Bootstrap 5 dropped .input-group-prepend; children go directly in .input-group.
        const spanInputGroup = jQuery('<span class="input-group-text" />').appendTo(this._element);
        this._inputRadio = jQuery(`<input type="radio" name="${options.radioName}" value="${options.radioValue}" ${checked ? 'checked="checked"' : ''}>`).appendTo(spanInputGroup);
        this._input = jQuery(`<input type="text" class="form-control" name="${options.nameInput}" value="${inputValue}">`).appendTo(this._element);
        if (options.clickRadio !== undefined) {
            this.setOnClickFnRadio(options.clickRadio);
        }
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * Set input value
     * @param {string} value
     */
    setInputValue(value) {
        this._input.val(value);
    }
    /**
     * Return the input value
     * @returns {string}
     */
    getInputValue() {
        return this._input.val();
    }
    /**
     * is box checked
     * @returns {boolean}
     */
    isChecked() {
        return this._inputRadio.is(':checked');
    }
    /**
     * Set the box checked or remove checked
     * @param {boolean} checked
     */
    setChecked(checked) {
        this._inputRadio.prop('checked', checked);
    }
    /**
     * Set input read only
     * @param {boolean} readonly
     */
    setInputReadOnly(readonly) {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        }
        else {
            this._input.removeAttr('disabled');
        }
    }
    /**
     * Is input read only
     * @returns {boolean}
     */
    isInputReadOnly() {
        return this._input.is('[disabled=disabled]');
    }
    /**
     * Set the onclick function for the radio input
     * @param {RadioInputClickFn} fn
     */
    setOnClickFnRadio(fn) {
        this._inputRadio.off('click').on('click', () => {
            fn();
        });
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this.setInputReadOnly(readonly);
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this.isInputReadOnly();
    }
}
exports.RadioInput = RadioInput;
