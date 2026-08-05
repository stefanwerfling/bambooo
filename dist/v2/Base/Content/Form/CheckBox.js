"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckBox = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * CheckBox object
 */
class CheckBox extends Widget_1.Widget {
    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _input;
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>}
     */
    _label;
    /**
     * Constructor
     * @param {CheckBoxOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['form-check'].concat(options.class);
        super(options);
        this._input = jQuery('<input type="checkbox" class="form-check-input">').appendTo(this._element);
        this._label = jQuery('<label class="form-check-label">').appendTo(this._element);
        this.setLabel(options.label ?? '');
        if (options.checked !== undefined) {
            this.setChecked(options.checked);
        }
        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label) {
        Component_1.Component.appendContentTo(this._label.empty(), label);
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        }
        else {
            this._input.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._input.is('[disabled=disabled]');
    }
    /**
     * is box checked
     * @returns {boolean}
     */
    isChecked() {
        return this._input.is(':checked');
    }
    /**
     * Set the box checked or remove checked
     * @param {boolean} checked
     */
    setChecked(checked) {
        this._input.prop('checked', checked);
    }
    /**
     * Set the onclick function for checkbox
     * @param {CheckBoxClickFn} fn
     */
    setOnClickFn(fn) {
        this._input.off('click').on('click', () => {
            fn();
        });
    }
}
exports.CheckBox = CheckBox;
