"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VtsSchemaForm = void 0;
const Widget_1 = require("../../Widget");
const SchemaFieldFactory_1 = require("./Schema/SchemaFieldFactory");
const SchemaFieldJson_1 = require("./Schema/SchemaFieldJson");
const SchemaFieldObject_1 = require("./Schema/SchemaFieldObject");
const SchemaJson_1 = require("./Schema/SchemaJson");
const Switch_1 = require("./Switch");
const Lang_1 = require("../../../Lang/Lang");
/**
 * VtsSchemaForm - a form generated from a vts schema description of an object: one field per item (input,
 * switch, select, nested object, JSON for the rest), "Edit as JSON", unknown keys of the value are kept.
 * Without an object schema the whole value is edited as JSON.
 */
class VtsSchemaForm extends Widget_1.Widget {
    /**
     * items of the object schema (null: no object schema)
     * @protected
     * @member {Record<string, SchemaDescription>|null}
     */
    _items;
    /**
     * current field
     * @protected
     * @member {SchemaField}
     */
    _field;
    /**
     * container of the field
     * @protected
     * @member {JQuery}
     */
    _container;
    /**
     * error of the JSON switch
     * @protected
     * @member {JQuery}
     */
    _error;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    _readOnly;
    /**
     * rows of the JSON field
     * @protected
     * @member {number}
     */
    _rawRows;
    /**
     * own fields of the app
     * @protected
     * @member {SchemaFieldCustomFn|undefined}
     */
    _fieldFactory;
    /**
     * readable labels
     * @protected
     * @member {SchemaFieldLabelFn|undefined}
     */
    _labelFn;
    /**
     * readable labels of choices
     * @protected
     * @member {SchemaValueLabelFn|undefined}
     */
    _valueLabelFn;
    /**
     * texts
     * @protected
     */
    _texts;
    /**
     * Constructor
     * @param {VtsSchemaFormOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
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
            noSchema: options.texts?.noSchema ?? Lang_1.Lang.t('No form for this data, edit it as JSON.'),
            noFields: options.texts?.noFields ?? Lang_1.Lang.t('No parameters.'),
            raw: options.texts?.raw ?? Lang_1.Lang.t('Edit as JSON'),
            notObject: options.texts?.notObject ?? Lang_1.Lang.t('a JSON object {...} is expected')
        };
        this._items = VtsSchemaForm.objectItems(options.schema);
        const value = options.value ?? {};
        const switchBox = jQuery('<div class="d-flex justify-content-end mb-2"/>').appendTo(this._element);
        this._error = jQuery('<div class="alert alert-danger py-2 small" role="alert"/>').hide().appendTo(this._element);
        this._container = jQuery('<div/>').appendTo(this._element);
        if (this._items === null) {
            this._field = new SchemaFieldJson_1.SchemaFieldJson('value', false, value, this._readOnly, this._rawRows);
            this._container.append(jQuery('<div class="form-text mb-2"/>').text(this._texts.noSchema));
            this._container.append(this._field.getElement());
            return;
        }
        this._field = new SchemaFieldObject_1.SchemaFieldObject('', this._items, false, value, this._readOnly, false, this._fieldFactory, this._labelFn, this._valueLabelFn);
        if (Object.keys(this._items).length === 0) {
            this._container.append(jQuery('<div class="text-body-secondary"/>').text(this._texts.noFields));
            return;
        }
        this._container.append(this._field.getElement());
        if (options.rawSwitch === false) {
            return;
        }
        const rawSwitch = new Switch_1.Switch({ label: this._texts.raw });
        rawSwitch.getElement().addClass('small');
        rawSwitch.appendTo(switchBox);
        rawSwitch.setChangeFn((raw) => {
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
    static objectItems(schema) {
        if (!SchemaJson_1.SchemaJson.isObject(schema)) {
            return null;
        }
        const desc = schema;
        if (desc.type !== 'object' || !SchemaJson_1.SchemaJson.isObject(desc.items) || SchemaFieldFactory_1.SchemaFieldFactory.isDescription(desc.items)) {
            return null;
        }
        return desc.items;
    }
    /**
     * Switch between the generated fields and JSON (false: the current input is invalid, nothing changed)
     * @param {boolean} raw
     * @returns {boolean}
     */
    setRaw(raw) {
        let value;
        try {
            value = this._field.getValue();
        }
        catch (e) {
            this._error.text(e instanceof Error ? e.message : String(e)).show();
            return false;
        }
        this._error.hide();
        this._container.empty();
        if (raw || this._items === null) {
            this._field = new SchemaFieldJson_1.SchemaFieldJson('value', false, value, this._readOnly, this._rawRows);
        }
        else {
            this._field = new SchemaFieldObject_1.SchemaFieldObject('', this._items, false, value, this._readOnly, false, this._fieldFactory, this._labelFn, this._valueLabelFn);
        }
        this._container.append(this._field.getElement());
        return true;
    }
    /**
     * Value (throws an Error with the field path on invalid input)
     * @returns {Record<string, unknown>}
     */
    getValue() {
        const value = this._field.getValue();
        if (!SchemaJson_1.SchemaJson.isObject(value)) {
            throw new Error(`value: ${this._texts.notObject}`);
        }
        return value;
    }
}
exports.VtsSchemaForm = VtsSchemaForm;
