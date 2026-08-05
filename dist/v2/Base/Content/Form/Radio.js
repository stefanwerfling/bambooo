"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Radio = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Radio object
 */
class Radio extends Widget_1.Widget {
    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _inputRadio;
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    _label = null;
    /**
     * Constructor
     * @param {RadioOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['form-check'].concat(options.class);
        super(options);
        this._inputRadio = jQuery(`<input class="form-check-input" type="radio" name="${options.radioName}" value="${options.radioValue}">`).appendTo(this._element);
        if (options.label !== undefined) {
            this.setLabel(options.label);
        }
        this.setChecked(options.checked ?? false);
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    _getLabel() {
        if (this._label === null) {
            this._label = jQuery('<label class="form-check-label"/>').appendTo(this._element);
        }
        return this._label;
    }
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label) {
        Component_1.Component.appendContentTo(this._getLabel().empty(), label);
    }
    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    getLabelElement() {
        return this._getLabel();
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
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._inputRadio.attr('disabled', 'disabled');
        }
        else {
            this._inputRadio.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._inputRadio.is('[disabled=disabled]');
    }
}
exports.Radio = Radio;
