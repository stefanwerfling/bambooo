"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Multiple = void 0;
const Widget_1 = require("../../Widget");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * Multiple (select2 multi-select wrapper)
 */
class Multiple extends Widget_1.Widget {
    /**
     * Limit
     * @protected
     * @member {number}
     */
    _limit = 0;
    /**
     * Constructor
     * @param {MultipleOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<select class="select2bs4" multiple="multiple" data-placeholder="Select a State" style="width: 100%;" />');
        super(options);
        if (options.limit !== undefined) {
            this.setLimit(options.limit);
        }
        if (options.values !== undefined) {
            for (const aoption of options.values) {
                this.addValue(aoption);
            }
        }
        if (options.value !== undefined) {
            this.setValue(options.value);
        }
        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }
    /**
     * Reload the select2 instance
     * @protected
     */
    _reload() {
        if (typeof this._element.select2 === 'function') {
            this._element.select2({
                theme: 'bootstrap4',
                maximumSelectionLength: this._limit
            });
        }
        else {
            console.log('Multiple: Select2 plugin not found!');
        }
    }
    /**
     * Set limit
     * @param {number} limit
     */
    setLimit(limit) {
        this._limit = limit;
        this._reload();
    }
    /**
     * Add value
     * @param {SelectOption} option
     */
    addValue(option) {
        jQuery(`<option value="${UtilHtml_js_1.UtilHtml.escape(option.key)}">${UtilHtml_js_1.UtilHtml.escape(option.value)}</option>`).appendTo(this._element);
        this._reload();
    }
    /**
     * clearValues
     */
    clearValues() {
        this._element.empty();
        this._reload();
    }
    /**
     * setValue
     * @param {string[]} values
     */
    setValue(values) {
        this._element.val(values);
        this._element.trigger('change');
    }
    /**
     * getValue
     * @returns {string[]}
     */
    getValue() {
        const val = this._element.val();
        if (Array.isArray(val)) {
            return val;
        }
        if (val === null || val === undefined) {
            return [];
        }
        return [String(val)];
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
exports.Multiple = Multiple;
