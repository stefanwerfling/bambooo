"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldFactory = void 0;
const Lang_1 = require("../../../../Lang/Lang");
const SchemaFieldInput_1 = require("./SchemaFieldInput");
const SchemaFieldJson_1 = require("./SchemaFieldJson");
const SchemaFieldObject_1 = require("./SchemaFieldObject");
const SchemaFieldSelect_1 = require("./SchemaFieldSelect");
const SchemaFieldSwitch_1 = require("./SchemaFieldSwitch");
/**
 * SchemaFieldFactory - field for a schema description:
 * string / number -> input, boolean -> switch (select with "not set" when optional), enum / equal -> select,
 * object -> nested fields, "or" of null and one scalar -> nullable input, everything else (array, object2, unions,
 * unknown) -> JSON textarea
 */
class SchemaFieldFactory {
    /**
     * Create a field
     * @param {string} path
     * @param {SchemaDescription} desc
     * @param {unknown} value
     * @param {boolean} readOnly
     * @param {SchemaFieldCustomFn} [custom] own fields of the app (also for nested objects)
     * @param {SchemaFieldLabelFn} [label] readable labels
     * @param {SchemaValueLabelFn} [valueLabel] readable labels of choices
     * @returns {SchemaField}
     */
    static create(path, desc, value, readOnly, custom, label, valueLabel) {
        const optional = desc.optional === true;
        const own = custom?.(path, desc, value, readOnly) ?? null;
        if (own !== null) {
            return own;
        }
        switch (desc.type) {
            case 'string':
                return new SchemaFieldInput_1.SchemaFieldInput(path, false, optional, false, value, readOnly);
            case 'number':
                return new SchemaFieldInput_1.SchemaFieldInput(path, true, optional, false, value, readOnly);
            case 'boolean':
                if (optional) {
                    return new SchemaFieldSelect_1.SchemaFieldSelect([[Lang_1.Lang.t('yes'), true], [Lang_1.Lang.t('no'), false]], true, value, readOnly);
                }
                return new SchemaFieldSwitch_1.SchemaFieldSwitch(value, readOnly);
            case 'enum':
                if (desc.values !== undefined && !Array.isArray(desc.values)) {
                    const keys = Object.keys(desc.values);
                    return new SchemaFieldSelect_1.SchemaFieldSelect(keys.map((v) => [valueLabel?.(path, v, keys) ?? v, SchemaFieldFactory._enumValue(v, value)]), optional, value, readOnly);
                }
                break;
            case 'equal':
                return new SchemaFieldSelect_1.SchemaFieldSelect([[JSON.stringify(desc.value), desc.value]], optional, value, readOnly);
            case 'object':
                if (desc.items !== undefined && !SchemaFieldFactory.isDescription(desc.items)) {
                    return new SchemaFieldObject_1.SchemaFieldObject(path, desc.items, optional, value, readOnly, true, custom, label, valueLabel);
                }
                break;
            case 'or':
                return SchemaFieldFactory._nullable(path, desc, value, readOnly) ?? new SchemaFieldJson_1.SchemaFieldJson(path, optional, value, readOnly);
        }
        return new SchemaFieldJson_1.SchemaFieldJson(path, optional, value, readOnly);
    }
    /**
     * A single description (array items) instead of an item record
     * @param {unknown} items
     * @returns {boolean}
     */
    static isDescription(items) {
        return typeof items === 'object' && items !== null && typeof items.type === 'string';
    }
    /**
     * "or" of null and one scalar type -> nullable input
     * @param {string} path
     * @param {SchemaDescription} desc
     * @param {unknown} value
     * @param {boolean} readOnly
     * @returns {SchemaField|null}
     * @protected
     */
    static _nullable(path, desc, value, readOnly) {
        if (!Array.isArray(desc.values) || desc.values.length !== 2) {
            return null;
        }
        const other = desc.values.find((v) => v.type !== 'null');
        if (other === undefined || !desc.values.some((v) => v.type === 'null')) {
            return null;
        }
        if (other.type === 'string' || other.type === 'number') {
            return new SchemaFieldInput_1.SchemaFieldInput(path, other.type === 'number', desc.optional === true, true, value, readOnly);
        }
        return null;
    }
    /**
     * Enum keys are strings; a numeric enum value of the data is matched as number
     * @param {string} key
     * @param {unknown} current
     * @returns {unknown}
     * @protected
     */
    static _enumValue(key, current) {
        if (typeof current === 'number' && String(current) === key) {
            return current;
        }
        return key;
    }
}
exports.SchemaFieldFactory = SchemaFieldFactory;
