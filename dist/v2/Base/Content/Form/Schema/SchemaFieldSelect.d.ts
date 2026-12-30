import { Select } from '../Select';
import { SchemaField } from './SchemaField';
/**
 * Choice field (enum, boolean with "not set", equal constants); option keys map to the values
 */
export declare class SchemaFieldSelect implements SchemaField {
    /**
     * Option key of "not set"
     */
    static readonly UNSET = "\0unset";
    /**
     * select
     * @protected
     * @member {Select}
     */
    protected _select: Select;
    /**
     * values by option key
     * @protected
     * @member {Map<string, unknown>}
     */
    protected _values: Map<string, unknown>;
    /**
     * Constructor
     * @param {[string, unknown][]} choices label + value
     * @param {boolean} unset offer "not set" (undefined)
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    constructor(choices: [string, unknown][], unset: boolean, value: unknown, readOnly: boolean);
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
