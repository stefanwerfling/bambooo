import { SchemaDescription } from './SchemaDescription';
import { SchemaField } from './SchemaField';
import { SchemaFieldCustomFn, SchemaFieldLabelFn, SchemaValueLabelFn } from './SchemaFieldFactory';
/**
 * Object field: one labeled field per schema item; keys of the value the schema does not know are kept
 */
export declare class SchemaFieldObject implements SchemaField {
    protected readonly _path: string;
    protected readonly _optional: boolean;
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * fields by key
     * @protected
     * @member {Map<string, SchemaField>}
     */
    protected _fields: Map<string, SchemaField>;
    /**
     * original value (unknown keys)
     * @protected
     * @member {Record<string, unknown>}
     */
    protected _original: Record<string, unknown>;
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
    constructor(_path: string, items: Record<string, SchemaDescription>, _optional: boolean, value: unknown, readOnly: boolean, nested: boolean, custom?: SchemaFieldCustomFn, labelFn?: SchemaFieldLabelFn, valueLabelFn?: SchemaValueLabelFn);
    /**
     * Element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * Value: the original object with the schema keys replaced (undefined removes a key)
     * @returns {unknown}
     */
    getValue(): unknown;
}
