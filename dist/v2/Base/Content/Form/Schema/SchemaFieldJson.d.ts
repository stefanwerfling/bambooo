import { Textarea } from '../Textarea';
import { SchemaField } from './SchemaField';
/**
 * JSON fallback field (arrays, maps, unions, unknown). Empty: undefined when optional, else null
 */
export declare class SchemaFieldJson implements SchemaField {
    protected readonly _path: string;
    protected readonly _optional: boolean;
    /**
     * textarea
     * @protected
     * @member {Textarea}
     */
    protected _textarea: Textarea;
    /**
     * Constructor
     * @param {string} _path
     * @param {boolean} _optional
     * @param {unknown} value
     * @param {boolean} readOnly
     * @param {number} rows
     */
    constructor(_path: string, _optional: boolean, value: unknown, readOnly: boolean, rows?: number);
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
