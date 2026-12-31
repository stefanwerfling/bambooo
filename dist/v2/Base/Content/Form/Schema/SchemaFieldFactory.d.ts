import { SchemaDescription } from './SchemaDescription';
import { SchemaField } from './SchemaField';
/**
 * Own field of an app for a path (null: the generated one), e.g. a picker instead of a text input
 */
export type SchemaFieldCustomFn = (path: string, desc: SchemaDescription, value: unknown, readOnly: boolean) => SchemaField | null;
/**
 * Readable label of a field by its path (null: the key is shown)
 */
export type SchemaFieldLabelFn = (path: string, key: string) => string | null;
/**
 * Readable label of a choice (enum value) of a field; values are all choices of the field, e.g. to tell enums
 * apart (null: the value is shown)
 */
export type SchemaValueLabelFn = (path: string, value: string, values: string[]) => string | null;
/**
 * SchemaFieldFactory - field for a schema description:
 * string / number -> input, boolean -> switch (select with "not set" when optional), enum / equal -> select,
 * object -> nested fields, "or" of null and one scalar -> nullable input, everything else (array, object2, unions,
 * unknown) -> JSON textarea
 */
export declare class SchemaFieldFactory {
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
    static create(path: string, desc: SchemaDescription, value: unknown, readOnly: boolean, custom?: SchemaFieldCustomFn, label?: SchemaFieldLabelFn, valueLabel?: SchemaValueLabelFn): SchemaField;
    /**
     * A single description (array items) instead of an item record
     * @param {unknown} items
     * @returns {boolean}
     */
    static isDescription(items: unknown): items is SchemaDescription;
    /**
     * "or" of null and one scalar type -> nullable input
     * @param {string} path
     * @param {SchemaDescription} desc
     * @param {unknown} value
     * @param {boolean} readOnly
     * @returns {SchemaField|null}
     * @protected
     */
    protected static _nullable(path: string, desc: SchemaDescription, value: unknown, readOnly: boolean): SchemaField | null;
    /**
     * Enum keys are strings; a numeric enum value of the data is matched as number
     * @param {string} key
     * @param {unknown} current
     * @returns {unknown}
     * @protected
     */
    protected static _enumValue(key: string, current: unknown): unknown;
}
