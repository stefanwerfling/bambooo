"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValueTable = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Widget_1 = require("../../Widget");
/**
 * ValueTable - shows data (params, results) as a readable two column table instead of JSON: nested objects and
 * lists as indented rows, values by type (text, number, yes / no, empty, date-like strings unchanged).
 */
class ValueTable extends Widget_1.Widget {
    /**
     * table body
     * @protected
     * @member {JQuery}
     */
    _tbody;
    /**
     * options
     * @protected
     * @member {ValueTableOptions}
     */
    _options;
    /**
     * rows written
     * @protected
     * @member {number}
     */
    _rows = 0;
    /**
     * rows left out
     * @protected
     * @member {number}
     */
    _skipped = 0;
    /**
     * Constructor
     * @param {ValueTableOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div class="table-responsive"/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-value-table'].concat(options.class);
        super(options);
        this._options = options;
        const table = jQuery('<table class="table table-sm align-top mb-0"/>').appendTo(this._element);
        const head = jQuery('<tr/>').appendTo(jQuery('<thead/>').appendTo(table));
        jQuery('<th style="width:35%"/>').text(options.texts?.name ?? Lang_1.Lang.t('Name')).appendTo(head);
        jQuery('<th/>').text(options.texts?.value ?? Lang_1.Lang.t('Value')).appendTo(head);
        this._tbody = jQuery('<tbody/>').appendTo(table);
        this.setValue(options.value);
    }
    /**
     * Set the value
     * @param {unknown} value
     */
    setValue(value) {
        this._tbody.empty();
        this._rows = 0;
        this._skipped = 0;
        if (ValueTable._isObject(value) && Object.keys(value).length > 0) {
            this._object(value, '', 0);
        }
        else if (Array.isArray(value) && value.length > 0) {
            this._list(value, '', 0);
        }
        else if (value !== undefined && value !== null && !ValueTable._isObject(value) && !Array.isArray(value)) {
            this._row('', '', value, 0, false);
        }
        else {
            jQuery('<tr/>').append(jQuery('<td colspan="2" class="text-body-secondary"/>').text(this._options.texts?.empty ?? Lang_1.Lang.t('No values.'))).appendTo(this._tbody);
        }
        if (this._skipped > 0) {
            jQuery('<tr/>').append(jQuery('<td colspan="2" class="text-body-secondary small"/>')
                .text((this._options.texts?.more ?? Lang_1.Lang.t('%d more')).replace('%d', `${this._skipped}`))).appendTo(this._tbody);
        }
    }
    /**
     * Plain object
     * @param {unknown} value
     * @returns {boolean}
     * @protected
     */
    static _isObject(value) {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }
    /**
     * Rows of an object
     * @param {Record<string, unknown>} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    _object(value, prefix, depth) {
        for (const [key, item] of Object.entries(value)) {
            const path = prefix === '' ? key : `${prefix}.${key}`;
            const label = depth === 0 ? this._options.labelFn?.(path) ?? null : null;
            this._entry(label ?? key, path, item, depth);
        }
    }
    /**
     * Rows of a list
     * @param {unknown[]} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    _list(value, prefix, depth) {
        value.forEach((item, index) => {
            this._entry(`${index + 1}.`, `${prefix}[${index}]`, item, depth);
        });
    }
    /**
     * Row of a key and its children
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @protected
     */
    _entry(name, path, value, depth) {
        const maxDepth = this._options.maxDepth ?? 6;
        const nested = (ValueTable._isObject(value) && Object.keys(value).length > 0) || (Array.isArray(value) && value.some((v) => typeof v === 'object' && v !== null));
        if (!nested || depth >= maxDepth) {
            this._row(name, path, value, depth, false);
            return;
        }
        this._row(name, path, value, depth, true);
        if (Array.isArray(value)) {
            this._list(value, path, depth + 1);
        }
        else {
            this._object(value, path, depth + 1);
        }
    }
    /**
     * One row
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @param {boolean} group the value follows as rows
     * @protected
     */
    _row(name, path, value, depth, group) {
        if (this._rows >= (this._options.maxRows ?? 500)) {
            this._skipped++;
            return;
        }
        this._rows++;
        const tr = jQuery('<tr/>').appendTo(this._tbody);
        const key = jQuery('<td class="text-nowrap"/>').css('padding-left', `${0.25 + (depth * 1.1)}rem`).attr('title', path).appendTo(tr);
        if (group) {
            key.addClass('fw-semibold');
        }
        key.text(name);
        const cell = jQuery('<td class="text-break"/>').appendTo(tr);
        if (group) {
            if (Array.isArray(value)) {
                cell.append(jQuery('<span class="text-body-secondary small"/>').text((this._options.texts?.items ?? Lang_1.Lang.t('%d items')).replace('%d', `${value.length}`)));
            }
            return;
        }
        cell.append(this._format(value));
    }
    /**
     * Value by type
     * @param {unknown} value
     * @returns {JQuery}
     * @protected
     */
    _format(value) {
        if (value === null || value === undefined || value === '') {
            return jQuery('<span class="text-body-secondary"/>').text('–');
        }
        if (typeof value === 'boolean') {
            return jQuery('<span class="badge"/>')
                .addClass(value ? 'text-bg-success' : 'text-bg-secondary')
                .text(value ? this._options.texts?.yes ?? Lang_1.Lang.t('yes') : this._options.texts?.no ?? Lang_1.Lang.t('no'));
        }
        if (typeof value === 'number') {
            return jQuery('<span class="font-monospace"/>').text(value.toLocaleString());
        }
        if (Array.isArray(value)) {
            if (value.length === 0) {
                return jQuery('<span class="text-body-secondary"/>').text('[]');
            }
            const box = jQuery('<span/>');
            for (const item of value) {
                box.append(jQuery('<span class="badge text-bg-light border me-1"/>').text(typeof item === 'string' ? item : JSON.stringify(item)));
            }
            return box;
        }
        if (typeof value === 'object') {
            const text = JSON.stringify(value);
            return jQuery('<code class="small"/>').text(text === '{}' ? '{}' : text);
        }
        const text = String(value);
        return jQuery('<span style="white-space:pre-wrap"/>').text(text.length > 2000 ? `${text.slice(0, 2000)}…` : text);
    }
}
exports.ValueTable = ValueTable;
