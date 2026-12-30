"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldJson = void 0;
const Textarea_1 = require("../Textarea");
const SchemaJson_1 = require("./SchemaJson");
/**
 * JSON fallback field (arrays, maps, unions, unknown). Empty: undefined when optional, else null
 */
class SchemaFieldJson {
    _path;
    _optional;
    /**
     * textarea
     * @protected
     * @member {Textarea}
     */
    _textarea;
    /**
     * Constructor
     * @param {string} _path
     * @param {boolean} _optional
     * @param {unknown} value
     * @param {boolean} readOnly
     * @param {number} rows
     */
    constructor(_path, _optional, value, readOnly, rows = 4) {
        this._path = _path;
        this._optional = _optional;
        this._textarea = new Textarea_1.Textarea({
            rows: rows,
            value: SchemaJson_1.SchemaJson.format(value),
            readOnly: readOnly,
            class: 'font-monospace small'
        });
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._textarea.getElement();
    }
    /**
     * Value
     * @returns {unknown}
     */
    getValue() {
        const text = this._textarea.getValue();
        if (text.trim() === '') {
            return this._optional ? undefined : null;
        }
        return SchemaJson_1.SchemaJson.parse(text, this._path);
    }
}
exports.SchemaFieldJson = SchemaFieldJson;
