import { Input } from '../Input';
import { SchemaField } from './SchemaField';
/**
 * String / number field. Empty input: undefined when optional, null when nullable, '' for a required string
 */
export declare class SchemaFieldInput implements SchemaField {
    protected readonly _path: string;
    protected readonly _number: boolean;
    protected readonly _optional: boolean;
    protected readonly _nullable: boolean;
    /**
     * input
     * @protected
     * @member {Input}
     */
    protected _input: Input;
    /**
     * Constructor
     * @param {string} _path
     * @param {boolean} _number
     * @param {boolean} _optional
     * @param {boolean} _nullable
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    constructor(_path: string, _number: boolean, _optional: boolean, _nullable: boolean, value: unknown, readOnly: boolean);
    /**
     * Element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * Value
     * @returns {unknown}
     */
    getValue(): unknown;
}
