"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaForm = void 0;
const Component_js_1 = require("../../Component.js");
const FormGroup_js_1 = require("./FormGroup.js");
const InputBottemBorderOnly2_js_1 = require("./InputBottemBorderOnly2.js");
const SelectBottemBorderOnly2_js_1 = require("./SelectBottemBorderOnly2.js");
const Switch_js_1 = require("./Switch.js");
const Textarea_js_1 = require("./Textarea.js");
/**
 * SchemaForm
 *
 * Renders a flat config form from a declarative field list and exposes the
 * values as a plain object. A widget is chosen per field `type`
 * (string/password/number/bool/enum/textarea); values are read/written through
 * {@link getValues} / {@link setValues}. Intended to render a server-supplied UI
 * description (e.g. a plugin config schema) without bespoke per-schema code.
 */
class SchemaForm extends Component_js_1.Component {
    /**
     * Rendered fields keyed by their `key`, with value accessors.
     * @protected
     */
    _accessors = new Map();
    /**
     * The field list last rendered.
     * @protected
     */
    _fields = [];
    /**
     * constructor
     * @param {ComponentType} element - Parent element the form is appended to.
     * @param {SchemaFormField[]} [fields] - Initial fields to render.
     */
    constructor(element, fields) {
        super();
        const telement = this._getAnyElement(element);
        this._element = jQuery('<div class="schemaform" />').appendTo(telement);
        if (fields) {
            this.setFields(fields);
        }
    }
    /**
     * Render the given fields, replacing any previously rendered ones.
     * @param {SchemaFormField[]} fields
     */
    setFields(fields) {
        this._fields = fields;
        this._accessors.clear();
        this._element.empty();
        for (const field of fields) {
            this._renderField(field);
        }
    }
    /**
     * Render a single field: a {@link FormGroup} with the matching widget and an
     * optional help text, and register its value accessor.
     * @protected
     * @param {SchemaFormField} field
     */
    _renderField(field) {
        const group = new FormGroup_js_1.FormGroup(this, field.label);
        let accessor;
        switch (field.type) {
            case 'bool': {
                const widget = new Switch_js_1.Switch(group, field.key, '');
                accessor = {
                    get: () => widget.isEnable(),
                    set: (value) => widget.setEnable(Boolean(value)),
                    setReadOnly: (readonly) => widget.setReadOnly(readonly)
                };
                break;
            }
            case 'number': {
                const widget = new InputBottemBorderOnly2_js_1.InputBottemBorderOnly2(group, field.key, InputBottemBorderOnly2_js_1.InputType.number);
                if (field.placeholder) {
                    widget.setPlaceholder(field.placeholder);
                }
                accessor = {
                    get: () => widget.getValueNum(),
                    set: (value) => widget.setValueNum(Number(value)),
                    setReadOnly: (readonly) => widget.setReadOnly(readonly)
                };
                break;
            }
            case 'enum': {
                const widget = new SelectBottemBorderOnly2_js_1.SelectBottemBorderOnly2(group);
                const options = (field.options ?? []).map((o) => ({
                    key: o.value,
                    value: o.label
                }));
                widget.setValues(options);
                accessor = {
                    get: () => widget.getSelectedValue(),
                    set: (value) => widget.setSelectedValue(`${value ?? ''}`),
                    setReadOnly: (readonly) => widget.setReadOnly(readonly)
                };
                break;
            }
            case 'textarea': {
                const widget = new Textarea_js_1.Textarea(group, field.placeholder);
                accessor = {
                    get: () => widget.getValue(),
                    set: (value) => widget.setValue(`${value ?? ''}`),
                    setReadOnly: (readonly) => widget.setReadOnly(readonly)
                };
                break;
            }
            case 'password':
            case 'string':
            default: {
                const type = field.type === 'password' ? InputBottemBorderOnly2_js_1.InputType.password : InputBottemBorderOnly2_js_1.InputType.text;
                const widget = new InputBottemBorderOnly2_js_1.InputBottemBorderOnly2(group, field.key, type);
                if (field.placeholder) {
                    widget.setPlaceholder(field.placeholder);
                }
                accessor = {
                    get: () => widget.getValue(),
                    set: (value) => widget.setValue(`${value ?? ''}`),
                    setReadOnly: (readonly) => widget.setReadOnly(readonly)
                };
                break;
            }
        }
        if (field.description) {
            jQuery('<small class="form-text text-muted" />')
                .text(field.description)
                .appendTo(group.getElement());
        }
        this._accessors.set(field.key, accessor);
        // Seed the widget with the field default so an unset field shows it.
        if (field.default !== undefined) {
            accessor.set(field.default);
        }
    }
    /**
     * Fill the form from a value object (keyed by field `key`). Missing keys fall
     * back to the field default.
     * @param {Record<string, unknown>} values
     */
    setValues(values) {
        for (const field of this._fields) {
            const accessor = this._accessors.get(field.key);
            if (!accessor) {
                continue;
            }
            if (Object.prototype.hasOwnProperty.call(values, field.key)) {
                accessor.set(values[field.key]);
            }
            else if (field.default !== undefined) {
                accessor.set(field.default);
            }
        }
    }
    /**
     * Read the current form values as a plain object keyed by field `key`.
     * @returns {Record<string, unknown>}
     */
    getValues() {
        const out = {};
        for (const [key, accessor] of this._accessors) {
            out[key] = accessor.get();
        }
        return out;
    }
    /**
     * Set every field read-only (or editable again).
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        for (const [, accessor] of this._accessors) {
            accessor.setReadOnly(readonly);
        }
    }
}
exports.SchemaForm = SchemaForm;
