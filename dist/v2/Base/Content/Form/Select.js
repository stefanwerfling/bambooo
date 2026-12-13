"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Select = void 0;
const Widget_1 = require("../../Widget");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * Select object
 */
class Select extends Widget_1.Widget {
    /**
     * selected value
     * @protected
     * @member {string}
     */
    _selectedValue = '';
    /**
     * Constructor
     * @param {SelectOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<select/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['form-select'].concat(options.class);
        super(options);
        // set empty function
        this.setChangeFn(options.change ?? (() => { }));
        if (options.values !== undefined) {
            this.setValues(options.values);
        }
        if (options.selectedValue !== undefined) {
            this.setSelectedValue(options.selectedValue);
        }
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * setValues
     * @param {SelectOption[]} options
     */
    setValues(options) {
        for (const aoption of options) {
            this.addValue(aoption);
        }
    }
    /**
     * addValue
     * @param {SelectOption} option
     */
    addValue(option) {
        let style = '';
        if (option.style) {
            style = `style="${UtilHtml_js_1.UtilHtml.escape(option.style)}"`;
        }
        jQuery(`<option ${style} value="${UtilHtml_js_1.UtilHtml.escape(option.key)}">${UtilHtml_js_1.UtilHtml.escape(option.value)}</option>`).appendTo(this._element);
    }
    /**
     * Return true when an option has the key
     * @param {string} key
     * @returns {boolean}
     */
    hasValue(key) {
        let result = false;
        this._element.find('option').each((_index, element) => {
            if (jQuery(element).val() === key) {
                result = true;
            }
        });
        return result;
    }
    /**
     * clearValues
     */
    clearValues() {
        this._element.empty();
    }
    /**
     * setChangeFn
     * @param {SelectChangeFn} onChangeFn
     */
    setChangeFn(onChangeFn) {
        this._element.off('change').on('change', () => {
            this._selectedValue = this._element.val();
            onChangeFn(this._selectedValue);
        });
    }
    /**
     * setSelectedValue
     * @param {string} value
     */
    setSelectedValue(value) {
        this._selectedValue = value;
        this._element.val(value).trigger('change');
    }
    /**
     * getSelectedValue
     * @returns {string}
     */
    getSelectedValue() {
        return this._selectedValue;
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._element.attr('disabled', 'disabled');
        }
        else {
            this._element.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._element.is('[disabled=disabled]');
    }
}
exports.Select = Select;
