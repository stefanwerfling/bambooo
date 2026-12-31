"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeyValueInput = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Widget_1 = require("../../Widget");
/**
 * KeyValueInput - a record as rows key → value with add / remove instead of JSON; the app supplies the controls
 * (e.g. a path picker as key, a typed value or another picker as value). Rows with an empty key are left out.
 */
class KeyValueInput extends Widget_1.Widget {
    /**
     * rows
     * @protected
     * @member {{row: JQuery, key: KeyValueControl, value: KeyValueControl}[]}
     */
    _rows = [];
    /**
     * row container
     * @protected
     * @member {JQuery}
     */
    _list;
    /**
     * options
     * @protected
     * @member {KeyValueInputOptions}
     */
    _options;
    /**
     * Constructor
     * @param {KeyValueInputOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-key-value-input'].concat(options.class);
        super(options);
        this._options = options;
        if (options.keyTitle !== undefined || options.valueTitle !== undefined) {
            const head = jQuery('<div class="row g-2 small text-body-secondary mb-1"/>').appendTo(this._element);
            jQuery('<div class="col-5"/>').text(options.keyTitle ?? '').appendTo(head);
            jQuery('<div class="col"/>').text(options.valueTitle ?? '').appendTo(head);
        }
        this._list = jQuery('<div/>').appendTo(this._element);
        for (const [key, value] of Object.entries(options.value ?? {})) {
            this.addRow(key, value);
        }
        if (options.readOnly !== true) {
            jQuery('<button type="button" class="btn btn-sm btn-outline-primary"/>')
                .append(jQuery('<i class="fa-solid fa-plus me-1" aria-hidden="true"/>'), document.createTextNode(options.addText ?? Lang_1.Lang.t('Add')))
                .on('click', () => {
                this.addRow('', undefined);
            })
                .appendTo(this._element);
        }
    }
    /**
     * Add a row
     * @param {string} key
     * @param {unknown} value
     */
    addRow(key, value) {
        const text = (v) => {
            const input = jQuery('<input type="text" class="form-control"/>').val(v === undefined ? '' : String(v)).prop('readonly', this._options.readOnly === true);
            return { getElement: () => input, getValue: () => `${input.val() ?? ''}` };
        };
        const keyControl = (this._options.keyControl ?? text)(key);
        const valueControl = (this._options.valueControl ?? text)(value);
        const row = jQuery('<div class="row g-2 align-items-start mb-2"/>').appendTo(this._list);
        jQuery('<div class="col-5"/>').append(keyControl.getElement()).appendTo(row);
        jQuery('<div class="col-auto pt-2 text-body-secondary"/>')
            .append(jQuery('<i class="fa-solid" aria-hidden="true"/>').addClass(this._options.separator ?? 'fa-arrow-left'))
            .appendTo(row);
        jQuery('<div class="col"/>').append(valueControl.getElement()).appendTo(row);
        const entry = { row: row, key: keyControl, value: valueControl };
        if (this._options.readOnly !== true) {
            jQuery('<div class="col-auto"/>').append(jQuery('<button type="button" class="btn btn-link text-danger px-1"/>')
                .attr('title', Lang_1.Lang.t('Remove'))
                .append(jQuery('<i class="fa-solid fa-trash" aria-hidden="true"/>'))
                .on('click', () => {
                row.remove();
                this._rows = this._rows.filter((r) => r !== entry);
            })).appendTo(row);
        }
        this._rows.push(entry);
    }
    /**
     * Value (rows with an empty key are left out; throws on a duplicate key or an invalid value)
     * @returns {Record<string, unknown>}
     */
    getValue() {
        const result = {};
        for (const r of this._rows) {
            const key = `${r.key.getValue() ?? ''}`.trim();
            if (key === '') {
                continue;
            }
            if (Object.hasOwn(result, key)) {
                throw new Error(Lang_1.Lang.t('"%s" is used twice', key));
            }
            result[key] = r.value.getValue();
        }
        return result;
    }
    /**
     * Number of rows
     * @returns {number}
     */
    count() {
        return this._rows.length;
    }
}
exports.KeyValueInput = KeyValueInput;
