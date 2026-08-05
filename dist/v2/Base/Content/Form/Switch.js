"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Switch = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Switch object
 */
class Switch extends Widget_1.Widget {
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
     * @param {SwitchOptions} opt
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
        options.class = ['form-check', 'form-switch'].concat(options.class);
        super(options);
        const id = this._uniqId();
        this._input = jQuery(`<input type="checkbox" class="form-check-input" role="switch" id="${id}" />`).appendTo(this._element);
        this._label = jQuery(`<label class="form-check-label" for="${id}" />`).appendTo(this._element);
        this.setLabel(options.label ?? '');
        if (options.change !== undefined) {
            this.setChangeFn(options.change);
        }
        if (options.enable !== undefined) {
            this.setEnable(options.enable);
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
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable) {
        this._input.prop('checked', enable);
        this._input.trigger('change');
    }
    /**
     * isEnable
     * @returns {boolean}
     */
    isEnable() {
        return this._input.is(':checked');
    }
    /**
     * setChangeFn
     * @param {SwitchChangeFn} onChangeFn
     */
    setChangeFn(onChangeFn) {
        this._input.off('change').on('change', () => {
            onChangeFn(this.isEnable());
        });
    }
    /**
     * setInativ
     * @param {boolean} inactiv
     */
    setInativ(inactiv) {
        if (inactiv) {
            this._input.attr('disabled', 'disabled');
        }
        else {
            this._input.removeAttr('disabled');
        }
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this.setInativ(readonly);
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._input.is('[disabled=disabled]');
    }
}
exports.Switch = Switch;
