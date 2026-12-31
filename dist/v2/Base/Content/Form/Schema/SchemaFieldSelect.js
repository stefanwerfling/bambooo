"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldSelect = void 0;
const Lang_1 = require("../../../../Lang/Lang");
const Select_1 = require("../Select");
/**
 * Choice field (enum, boolean with "not set", equal constants); option keys map to the values
 */
class SchemaFieldSelect {
    /**
     * Option key of "not set"
     */
    static UNSET = '\u0000unset';
    /**
     * select
     * @protected
     * @member {Select}
     */
    _select;
    /**
     * values by option key
     * @protected
     * @member {Map<string, unknown>}
     */
    _values = new Map();
    /**
     * Constructor
     * @param {[string, unknown][]} choices label + value
     * @param {boolean} unset offer "not set" (undefined)
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    constructor(choices, unset, value, readOnly) {
        const options = [];
        if (unset) {
            options.push({ key: SchemaFieldSelect.UNSET, value: Lang_1.Lang.t('- not set -') });
            this._values.set(SchemaFieldSelect.UNSET, undefined);
        }
        let selected = unset ? SchemaFieldSelect.UNSET : '';
        choices.forEach(([label, choice], index) => {
            const key = `v${index}`;
            options.push({ key: key, value: label });
            this._values.set(key, choice);
            if (choice === value || (selected === '' && index === 0)) {
                selected = key;
            }
        });
        this._select = new Select_1.Select({ values: options, readOnly: readOnly });
        this._select.setSelectedValue(selected);
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._select.getElement();
    }
    /**
     * Value
     * @returns {unknown}
     */
    getValue() {
        return this._values.get(this._select.getSelectedValue());
    }
}
exports.SchemaFieldSelect = SchemaFieldSelect;
