import { Widget, WidgetOptions } from '../../Widget';
import { SchemaDescription } from './Schema/SchemaDescription';
import { SchemaField } from './Schema/SchemaField';
import { SchemaFieldCustomFn, SchemaFieldLabelFn, SchemaValueLabelFn } from './Schema/SchemaFieldFactory';
/**
 * VtsSchemaForm options
 */
export type VtsSchemaFormOptions = WidgetOptions & {
    /**
     * Schema description (vts `Schema.describe()` JSON) of an object
     */
    schema?: unknown;
    /**
     * Object to edit
     */
    value?: Record<string, unknown>;
    readOnly?: boolean;
    /**
     * Offer "Edit as JSON", default true
     */
    rawSwitch?: boolean;
    /**
     * Rows of the JSON textarea, default 14
     */
    rawRows?: number;
    /**
     * Own fields for paths (e.g. pickers), null keeps the generated one
     */
    fieldFactory?: SchemaFieldCustomFn;
    /**
     * readable labels of fields by path (default: the key)
     */
    labelFn?: SchemaFieldLabelFn;
    /**
     * readable labels of choices (enum values; default: the value)
     */
    valueLabelFn?: SchemaValueLabelFn;
    /**
     * Texts
     */
    texts?: {
        noSchema?: string;
        noFields?: string;
        raw?: string;
        notObject?: string;
    };
};
/**
 * VtsSchemaForm - a form generated from a vts schema description of an object: one field per item (input,
 * switch, select, nested object, JSON for the rest), "Edit as JSON", unknown keys of the value are kept.
 * Without an object schema the whole value is edited as JSON.
 */
export declare class VtsSchemaForm extends Widget {
    /**
     * items of the object schema (null: no object schema)
     * @protected
     * @member {Record<string, SchemaDescription>|null}
     */
    protected _items: Record<string, SchemaDescription> | null;
    /**
     * current field
     * @protected
     * @member {SchemaField}
     */
    protected _field: SchemaField;
    /**
     * container of the field
     * @protected
     * @member {JQuery}
     */
    protected _container: JQuery;
    /**
     * error of the JSON switch
     * @protected
     * @member {JQuery}
     */
    protected _error: JQuery;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * rows of the JSON field
     * @protected
     * @member {number}
     */
    protected _rawRows: number;
    /**
     * own fields of the app
     * @protected
     * @member {SchemaFieldCustomFn|undefined}
     */
    protected _fieldFactory: SchemaFieldCustomFn | undefined;
    /**
     * readable labels
     * @protected
     * @member {SchemaFieldLabelFn|undefined}
     */
    protected _labelFn: SchemaFieldLabelFn | undefined;
    /**
     * readable labels of choices
     * @protected
     * @member {SchemaValueLabelFn|undefined}
     */
    protected _valueLabelFn: SchemaValueLabelFn | undefined;
    /**
     * texts
     * @protected
     */
    protected _texts: Required<NonNullable<VtsSchemaFormOptions['texts']>>;
    /**
     * Constructor
     * @param {VtsSchemaFormOptions} opt
     */
    constructor(opt?: VtsSchemaFormOptions);
    /**
     * Items of an object description (null: not an object with items)
     * @param {unknown} schema
     * @returns {Record<string, SchemaDescription>|null}
     */
    static objectItems(schema: unknown): Record<string, SchemaDescription> | null;
    /**
     * Switch between the generated fields and JSON (false: the current input is invalid, nothing changed)
     * @param {boolean} raw
     * @returns {boolean}
     */
    setRaw(raw: boolean): boolean;
    /**
     * Value (throws an Error with the field path on invalid input)
     * @returns {Record<string, unknown>}
     */
    getValue(): Record<string, unknown>;
}
