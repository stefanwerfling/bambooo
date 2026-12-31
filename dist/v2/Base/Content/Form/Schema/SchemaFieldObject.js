"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldObject = void 0;
const SchemaFieldFactory_1 = require("./SchemaFieldFactory");
const SchemaJson_1 = require("./SchemaJson");
/**
 * Object field: one labeled field per schema item; keys of the value the schema does not know are kept
 */
class SchemaFieldObject {
    _path;
    _optional;
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * fields by key
     * @protected
     * @member {Map<string, SchemaField>}
     */
    _fields = new Map();
    /**
     * original value (unknown keys)
     * @protected
     * @member {Record<string, unknown>}
     */
    _original;
    /**
     * Constructor
     * @param {string} _path
     * @param {Record<string, SchemaDescription>} items
     * @param {boolean} _optional
     * @param {unknown} value
     * @param {boolean} readOnly
     * @param {boolean} nested draw a line beside the fields
     * @param {SchemaFieldCustomFn} [custom] own fields of the app
     * @param {SchemaFieldLabelFn} [labelFn] readable labels
     * @param {SchemaValueLabelFn} [valueLabelFn] readable labels of choices
     */
    constructor(_path, items, _optional, value, readOnly, nested, custom, labelFn, valueLabelFn) {
        this._path = _path;
        this._optional = _optional;
        this._original = SchemaJson_1.SchemaJson.isObject(value) ? JSON.parse(JSON.stringify(value)) : {};
        this._element = jQuery('<div/>');
        if (nested) {
            this._element.addClass('bambooo-schema-nested border-start border-3 ps-3');
        }
        for (const [key, desc] of Object.entries(items)) {
            const path = _path === '' ? key : `${_path}.${key}`;
            const field = SchemaFieldFactory_1.SchemaFieldFactory.create(path, desc, this._original[key], readOnly, custom, labelFn, valueLabelFn);
            const group = jQuery('<div class="mb-3"/>').attr('data-key', key).appendTo(this._element);
            const label = jQuery('<label class="form-label"/>').text(labelFn?.(path, key) ?? key).appendTo(group);
            if (desc.optional !== true) {
                label.append(jQuery('<span class="text-danger"/>').text(' *'));
            }
            group.append(field.getElement());
            if (desc.description !== undefined && desc.description !== '') {
                group.append(jQuery('<div class="form-text"/>').text(desc.description));
            }
            this._fields.set(key, field);
        }
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * Value: the original object with the schema keys replaced (undefined removes a key)
     * @returns {unknown}
     */
    getValue() {
        const result = JSON.parse(JSON.stringify(this._original));
        for (const [key, field] of this._fields) {
            const value = field.getValue();
            if (value === undefined) {
                delete result[key];
            }
            else {
                result[key] = value;
            }
        }
        return result;
    }
}
exports.SchemaFieldObject = SchemaFieldObject;
