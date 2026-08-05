"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchWidget = void 0;
require("jquery");
require("select2");
const Widget_1 = require("../../Widget");
/**
 * Search widget (select2 wrapper)
 */
class SearchWidget extends Widget_1.Widget {
    /**
     * Select2 object
     * @protected
     * @member {JQuery<HTMLSelectElement>}
     */
    _select;
    /**
     * Select options
     * @protected
     * @member {SearchWidgetSelectOptions}
     */
    _selectOptions = {
        theme: 'bootstrap4',
        placeholder: '',
        data: null,
        ajax: null,
        allowClear: false,
        maximumSelectionLength: 1,
        templateResult: (entryData) => {
            return entryData.text;
        },
        templateSelection: (entryData) => {
            return entryData.text;
        }
    };
    /**
     * Constructor
     * @param {SearchWidgetOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        super(options);
        this._select = jQuery('<select class="select2bs4" multiple="multiple" style="width: 100%;">').appendTo(this._element);
        this._updateSelect();
        if (options.placeholder !== undefined) {
            this.setPlaceholder(options.placeholder);
        }
        if (options.data !== undefined) {
            this.setData(options.data);
        }
        if (options.requestUrl !== undefined) {
            this.setRequestUrl(options.requestUrl);
        }
        if (options.requestTransport !== undefined) {
            this.setRequestTransport(options.requestTransport);
        }
        if (options.allowClear !== undefined) {
            this.setAllowClear(options.allowClear);
        }
        if (options.maximumSelectionLength !== undefined) {
            this.setMaximumSelectionLength(options.maximumSelectionLength);
        }
        if (options.onTemplateResult !== undefined) {
            this.setOnTemplateResult(options.onTemplateResult);
        }
        if (options.onTemplateSelection !== undefined) {
            this.setOnTemplateSelection(options.onTemplateSelection);
        }
        if (options.onSelect !== undefined) {
            this.setOnSelect(options.onSelect);
        }
        if (options.onUnselect !== undefined) {
            this.setOnUnselect(options.onUnselect);
        }
        if (options.onSelecting !== undefined) {
            this.setOnSelecting(options.onSelecting);
        }
        if (options.value !== undefined) {
            this.setValue(options.value);
        }
        if (options.values !== undefined) {
            this.setValues(options.values);
        }
    }
    /**
     * Set read only
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._select.attr('disabled', 'disabled');
        }
        else {
            this._select.removeAttr('disabled');
        }
    }
    /**
     * Is read only
     * @returns {boolean}
     */
    isReadOnly() {
        return this._select.is('[disabled=disabled]');
    }
    /**
     * Update the select
     * @protected
     */
    _updateSelect() {
        this._select.select2(this._selectOptions);
    }
    /**
     * setPlaceholder
     * @param {string} placeholder
     */
    setPlaceholder(placeholder) {
        this._selectOptions.placeholder = placeholder;
        this._updateSelect();
    }
    /**
     * Set data list for select
     * @param {SearchWidgetData[]} data
     */
    setData(data) {
        this._selectOptions.data = data;
        this._selectOptions.ajax = null;
        this._updateSelect();
    }
    /**
     * Set the request url
     * @param {string} url
     */
    setRequestUrl(url) {
        this._selectOptions.ajax = {
            url: url,
            dataType: 'json'
        };
        this._selectOptions.data = null;
        this._updateSelect();
    }
    /**
     * Set request transport
     * @param {SearchWidgetSelect2AjaxTransportExt<T>} cTransport
     * @param {T} options
     * @template T
     */
    setRequestTransport(cTransport, options) {
        this._selectOptions.ajax = {
            transport: (params, success, failure) => {
                return cTransport(params, success, failure, options);
            }
        };
        this._selectOptions.data = null;
        this._updateSelect();
    }
    /**
     * Set allow to clear
     * @param {boolean} allow
     */
    setAllowClear(allow) {
        this._selectOptions.allowClear = allow;
        this._updateSelect();
    }
    /**
     * Set the maximum selection length
     * @param {number} len
     */
    setMaximumSelectionLength(len) {
        this._selectOptions.maximumSelectionLength = len;
        this._updateSelect();
    }
    /**
     * Set the on template result
     * @param {SearchWidgetOnTemplateResult|null} on
     */
    setOnTemplateResult(on) {
        if (on === null) {
            this._selectOptions.templateResult = (entryData) => {
                return entryData.text;
            };
        }
        else {
            this._selectOptions.templateResult = on;
        }
        this._updateSelect();
    }
    /**
     * Set the on template selection
     * @param {SearchWidgetOnTemplateSelection|null} on
     */
    setOnTemplateSelection(on) {
        if (on === null) {
            this._selectOptions.templateSelection = (entryData) => {
                return entryData.text;
            };
        }
        else {
            this._selectOptions.templateSelection = on;
        }
        this._updateSelect();
    }
    /**
     * setOnSelect
     * @param {SearchWidgetOnEvent} on
     */
    setOnSelect(on) {
        this._select.off('select2:select');
        this._select.on('select2:select', on);
    }
    /**
     * Set on unselect
     * @param {SearchWidgetOnEvent} on
     */
    setOnUnselect(on) {
        this._select.off('select2:unselect');
        this._select.on('select2:unselect', on);
    }
    /**
     * Set on selecting
     * @param {SearchWidgetOnEvent} on
     */
    setOnSelecting(on) {
        this._select.off('select2:selecting');
        this._select.on('select2:selecting', on);
    }
    /**
     * Add class
     * @param {string} aclass
     */
    addClass(aclass) {
        jQuery(this._select.data('select2').$container).addClass(aclass);
    }
    /**
     * Remove class
     * @param {string} aclass
     */
    removeClass(aclass) {
        jQuery(this._select.data('select2').$container).removeClass(aclass);
    }
    /**
     * Return the value from selection
     * @returns {SearchWidgetData|null}
     */
    getValue() {
        const data = this._select.select2('data');
        if (Array.isArray(data) && data.length > 0) {
            return data[0];
        }
        return null;
    }
    /**
     * Return multiple values from selection
     * @returns {SearchWidgetData[]}
     */
    getValues() {
        const data = this._select.select2('data');
        if (Array.isArray(data) && data.length > 0) {
            return data;
        }
        return [];
    }
    /**
     * Set the value
     * @param {SearchWidgetData|null} value
     */
    setValue(value) {
        if (value === null) {
            this.setValues(null);
        }
        else {
            this.setValues([value]);
        }
    }
    /**
     * Set values
     * @param {SearchWidgetData[]|null} values
     */
    setValues(values) {
        this.clear();
        if (values === null || values.length === 0) {
            return;
        }
        for (const value of values) {
            const option = new Option(value?.text, value?.id, true, true);
            this._select.append(option);
        }
        this._select.trigger('change');
        this._select.trigger({
            type: 'select2:select',
            params: {
                data: values
            }
        });
    }
    /**
     * Clear selects
     */
    clear() {
        this._select.empty().trigger('change');
    }
}
exports.SearchWidget = SearchWidget;
