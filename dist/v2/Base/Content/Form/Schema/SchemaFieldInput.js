"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldInput = void 0;
const Input_1 = require("../Input");
/**
 * String / number field. Empty input: undefined when optional, null when nullable, '' for a required string
 */
class SchemaFieldInput {
    _path;
    _number;
    _optional;
    _nullable;
    /**
     * input
     * @protected
     * @member {Input}
     */
    _input;
    /**
     * Constructor
     * @param {string} _path
     * @param {boolean} _number
     * @param {boolean} _optional
     * @param {boolean} _nullable
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    constructor(_path, _number, _optional, _nullable, value, readOnly) {
        this._path = _path;
        this._number = _number;
        this._optional = _optional;
        this._nullable = _nullable;
        this._input = new Input_1.Input({
            type: _number ? Input_1.InputType.number : Input_1.InputType.text,
            value: value === undefined || value === null ? '' : String(value),
            placeholder: _nullable ? 'null' : '',
            readOnly: readOnly
        });
        if (_number) {
            this._input.getElement().attr('step', 'any');
        }
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._input.getElement();
    }
    /**
     * Value
     * @returns {unknown}
     */
    getValue() {
        const text = this._input.getValue();
        if (text === '') {
            if (this._optional) {
                return undefined;
            }
            if (this._nullable) {
                return null;
            }
            if (this._number) {
                throw new Error(`${this._path}: a number is required`);
            }
            return '';
        }
        if (this._number) {
            const num = Number(text);
            if (Number.isNaN(num)) {
                throw new Error(`${this._path}: "${text}" is not a number`);
            }
            return num;
        }
        return text;
    }
}
exports.SchemaFieldInput = SchemaFieldInput;
