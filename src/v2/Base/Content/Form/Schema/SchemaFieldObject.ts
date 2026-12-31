import {SchemaDescription} from './SchemaDescription';
import {SchemaField} from './SchemaField';
import {SchemaFieldCustomFn, SchemaFieldFactory, SchemaFieldLabelFn, SchemaValueLabelFn} from './SchemaFieldFactory';
import {SchemaJson} from './SchemaJson';

/**
 * Object field: one labeled field per schema item; keys of the value the schema does not know are kept
 */
export class SchemaFieldObject implements SchemaField {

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
    protected _fields: Map<string, SchemaField> = new Map<string, SchemaField>();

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
    public constructor(
        protected readonly _path: string,
        items: Record<string, SchemaDescription>,
        protected readonly _optional: boolean,
        value: unknown,
        readOnly: boolean,
        nested: boolean,
        custom?: SchemaFieldCustomFn,
        labelFn?: SchemaFieldLabelFn,
        valueLabelFn?: SchemaValueLabelFn
    ) {
        this._original = SchemaJson.isObject(value) ? JSON.parse(JSON.stringify(value)) as Record<string, unknown> : {};
        this._element = jQuery('<div/>');

        if (nested) {
            this._element.addClass('bambooo-schema-nested border-start border-3 ps-3');
        }

        for (const [key, desc] of Object.entries(items)) {
            const path = _path === '' ? key : `${_path}.${key}`;
            const field = SchemaFieldFactory.create(path, desc, this._original[key], readOnly, custom, labelFn, valueLabelFn);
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
    public getElement(): JQuery {
        return this._element;
    }

    /**
     * Value: the original object with the schema keys replaced (undefined removes a key)
     * @returns {unknown}
     */
    public getValue(): unknown {
        const result: Record<string, unknown> = JSON.parse(JSON.stringify(this._original)) as Record<string, unknown>;

        for (const [key, field] of this._fields) {
            const value = field.getValue();

            if (value === undefined) {
                delete result[key];
            } else {
                result[key] = value;
            }
        }

        return result;
    }

}
