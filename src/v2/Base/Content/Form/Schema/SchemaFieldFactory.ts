import {Lang} from '../../../../Lang/Lang';
import {SchemaDescription} from './SchemaDescription';
import {SchemaField} from './SchemaField';
import {SchemaFieldInput} from './SchemaFieldInput';
import {SchemaFieldJson} from './SchemaFieldJson';
import {SchemaFieldObject} from './SchemaFieldObject';
import {SchemaFieldSelect} from './SchemaFieldSelect';
import {SchemaFieldSwitch} from './SchemaFieldSwitch';

/**
 * Own field of an app for a path (null: the generated one), e.g. a picker instead of a text input
 */
export type SchemaFieldCustomFn = (path: string, desc: SchemaDescription, value: unknown, readOnly: boolean) => SchemaField|null;

/**
 * Readable label of a field by its path (null: the key is shown)
 */
export type SchemaFieldLabelFn = (path: string, key: string) => string|null;

/**
 * Readable label of a choice (enum value) of a field; values are all choices of the field, e.g. to tell enums
 * apart (null: the value is shown)
 */
export type SchemaValueLabelFn = (path: string, value: string, values: string[]) => string|null;

/**
 * SchemaFieldFactory - field for a schema description:
 * string / number -> input, boolean -> switch (select with "not set" when optional), enum / equal -> select,
 * object -> nested fields, "or" of null and one scalar -> nullable input, everything else (array, object2, unions,
 * unknown) -> JSON textarea
 */
export class SchemaFieldFactory {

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
    public static create(
        path: string,
        desc: SchemaDescription,
        value: unknown,
        readOnly: boolean,
        custom?: SchemaFieldCustomFn,
        label?: SchemaFieldLabelFn,
        valueLabel?: SchemaValueLabelFn
    ): SchemaField {
        const optional = desc.optional === true;
        const own = custom?.(path, desc, value, readOnly) ?? null;

        if (own !== null) {
            return own;
        }

        switch (desc.type) {
            case 'string':
                return new SchemaFieldInput(path, false, optional, false, value, readOnly);

            case 'number':
                return new SchemaFieldInput(path, true, optional, false, value, readOnly);

            case 'boolean':
                if (optional) {
                    return new SchemaFieldSelect([[Lang.t('yes'), true], [Lang.t('no'), false]], true, value, readOnly);
                }

                return new SchemaFieldSwitch(value, readOnly);

            case 'enum':
                if (desc.values !== undefined && !Array.isArray(desc.values)) {
                    const keys = Object.keys(desc.values);

                    return new SchemaFieldSelect(
                        keys.map((v: string): [string, unknown] => [valueLabel?.(path, v, keys) ?? v, SchemaFieldFactory._enumValue(v, value)]),
                        optional,
                        value,
                        readOnly
                    );
                }
                break;

            case 'equal':
                return new SchemaFieldSelect([[JSON.stringify(desc.value), desc.value]], optional, value, readOnly);

            case 'object':
                if (desc.items !== undefined && !SchemaFieldFactory.isDescription(desc.items)) {
                    return new SchemaFieldObject(path, desc.items, optional, value, readOnly, true, custom, label, valueLabel);
                }
                break;

            case 'or':
                return SchemaFieldFactory._nullable(path, desc, value, readOnly) ?? new SchemaFieldJson(path, optional, value, readOnly);
        }

        return new SchemaFieldJson(path, optional, value, readOnly);
    }

    /**
     * A single description (array items) instead of an item record
     * @param {unknown} items
     * @returns {boolean}
     */
    public static isDescription(items: unknown): items is SchemaDescription {
        return typeof items === 'object' && items !== null && typeof (items as SchemaDescription).type === 'string';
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
    protected static _nullable(path: string, desc: SchemaDescription, value: unknown, readOnly: boolean): SchemaField|null {
        if (!Array.isArray(desc.values) || desc.values.length !== 2) {
            return null;
        }

        const other = desc.values.find((v: SchemaDescription): boolean => v.type !== 'null');

        if (other === undefined || !desc.values.some((v: SchemaDescription): boolean => v.type === 'null')) {
            return null;
        }

        if (other.type === 'string' || other.type === 'number') {
            return new SchemaFieldInput(path, other.type === 'number', desc.optional === true, true, value, readOnly);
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
    protected static _enumValue(key: string, current: unknown): unknown {
        if (typeof current === 'number' && String(current) === key) {
            return current;
        }

        return key;
    }

}
