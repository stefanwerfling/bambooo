import {Widget, WidgetOptions} from '../../Widget';
import {SchemaDescription} from './Schema/SchemaDescription';
import {SchemaField} from './Schema/SchemaField';
import {SchemaFieldCustomFn, SchemaFieldFactory, SchemaFieldLabelFn, SchemaValueLabelFn} from './Schema/SchemaFieldFactory';
import {SchemaFieldJson} from './Schema/SchemaFieldJson';
import {SchemaFieldObject} from './Schema/SchemaFieldObject';
import {SchemaJson} from './Schema/SchemaJson';
import {Switch} from './Switch';
import {Lang} from '../../../Lang/Lang';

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
export class VtsSchemaForm extends Widget {

    /**
     * items of the object schema (null: no object schema)
     * @protected
     * @member {Record<string, SchemaDescription>|null}
     */
    protected _items: Record<string, SchemaDescription>|null;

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
    protected _fieldFactory: SchemaFieldCustomFn|undefined;

    /**
     * readable labels
     * @protected
     * @member {SchemaFieldLabelFn|undefined}
     */
    protected _labelFn: SchemaFieldLabelFn|undefined;

    /**
     * readable labels of choices
     * @protected
     * @member {SchemaValueLabelFn|undefined}
     */
    protected _valueLabelFn: SchemaValueLabelFn|undefined;

    /**
     * texts
     * @protected
     */
    protected _texts: Required<NonNullable<VtsSchemaFormOptions['texts']>>;

    /**
     * Constructor
     * @param {VtsSchemaFormOptions} opt
     */
    public constructor(opt?: VtsSchemaFormOptions) {
        let options: VtsSchemaFormOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-vts-schema-form'].concat(options.class);

        super(options);

        this._readOnly = options.readOnly === true;
        this._rawRows = options.rawRows ?? 14;
        this._fieldFactory = options.fieldFactory;
        this._labelFn = options.labelFn;
        this._valueLabelFn = options.valueLabelFn;
        this._texts = {
            noSchema: options.texts?.noSchema ?? Lang.t('No form for this data, edit it as JSON.'),
            noFields: options.texts?.noFields ?? Lang.t('No parameters.'),
            raw: options.texts?.raw ?? Lang.t('Edit as JSON'),
            notObject: options.texts?.notObject ?? Lang.t('a JSON object {...} is expected')
        };
        this._items = VtsSchemaForm.objectItems(options.schema);

        const value = options.value ?? {};
        const switchBox = jQuery('<div class="d-flex justify-content-end mb-2"/>').appendTo(this._element);

        this._error = jQuery('<div class="alert alert-danger py-2 small" role="alert"/>').hide().appendTo(this._element);
        this._container = jQuery('<div/>').appendTo(this._element);

        if (this._items === null) {
            this._field = new SchemaFieldJson('value', false, value, this._readOnly, this._rawRows);
            this._container.append(jQuery('<div class="form-text mb-2"/>').text(this._texts.noSchema));
            this._container.append(this._field.getElement());
            return;
        }

        this._field = new SchemaFieldObject('', this._items, false, value, this._readOnly, false, this._fieldFactory, this._labelFn, this._valueLabelFn);

        if (Object.keys(this._items).length === 0) {
            this._container.append(jQuery('<div class="text-body-secondary"/>').text(this._texts.noFields));
            return;
        }

        this._container.append(this._field.getElement());

        if (options.rawSwitch === false) {
            return;
        }

        const rawSwitch = new Switch({label: this._texts.raw});

        rawSwitch.getElement().addClass('small');
        rawSwitch.appendTo(switchBox);
        rawSwitch.setChangeFn((raw: boolean): void => {
            if (!this.setRaw(raw)) {
                rawSwitch.getElement().find('input').prop('checked', !raw);
            }
        });
    }

    /**
     * Items of an object description (null: not an object with items)
     * @param {unknown} schema
     * @returns {Record<string, SchemaDescription>|null}
     */
    public static objectItems(schema: unknown): Record<string, SchemaDescription>|null {
        if (!SchemaJson.isObject(schema)) {
            return null;
        }

        const desc = schema as SchemaDescription;

        if (desc.type !== 'object' || !SchemaJson.isObject(desc.items) || SchemaFieldFactory.isDescription(desc.items)) {
            return null;
        }

        return desc.items as Record<string, SchemaDescription>;
    }

    /**
     * Switch between the generated fields and JSON (false: the current input is invalid, nothing changed)
     * @param {boolean} raw
     * @returns {boolean}
     */
    public setRaw(raw: boolean): boolean {
        let value: unknown;

        try {
            value = this._field.getValue();
        } catch (e) {
            this._error.text(e instanceof Error ? e.message : String(e)).show();
            return false;
        }

        this._error.hide();
        this._container.empty();

        if (raw || this._items === null) {
            this._field = new SchemaFieldJson('value', false, value, this._readOnly, this._rawRows);
        } else {
            this._field = new SchemaFieldObject('', this._items, false, value, this._readOnly, false, this._fieldFactory, this._labelFn, this._valueLabelFn);
        }

        this._container.append(this._field.getElement());

        return true;
    }

    /**
     * Value (throws an Error with the field path on invalid input)
     * @returns {Record<string, unknown>}
     */
    public getValue(): Record<string, unknown> {
        const value = this._field.getValue();

        if (!SchemaJson.isObject(value)) {
            throw new Error(`value: ${this._texts.notObject}`);
        }

        return value;
    }

}
