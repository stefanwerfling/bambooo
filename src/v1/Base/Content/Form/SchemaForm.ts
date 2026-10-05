import {Component, ComponentType} from '../../Component.js';
import {FormGroup} from './FormGroup.js';
import {InputBottemBorderOnly2, InputType} from './InputBottemBorderOnly2.js';
import {SelectBottemBorderOnly2, SelectOption} from './SelectBottemBorderOnly2.js';
import {Switch} from './Switch.js';
import {Textarea} from './Textarea.js';

/**
 * A single declarative field of a {@link SchemaForm}. Deliberately generic and
 * free of any application dependency — the consumer maps its own field schema
 * onto this shape. `type` is a widget hint (see the `switch` in
 * {@link SchemaForm._renderField} for the recognized values; unknown types fall
 * back to a text input).
 */
export type SchemaFormField = {
    key: string;
    type: string;
    label: string;
    description?: string;
    placeholder?: string;
    required?: boolean;
    default?: string|number|boolean;
    options?: {value: string; label: string;}[];
    group?: string;
};

/**
 * Per-field read/write accessor bound to the rendered widget.
 * @protected
 */
type SchemaFormAccessor = {
    get(): unknown;
    set(value: unknown): void;
    setReadOnly(readonly: boolean): void;
};

/**
 * SchemaForm
 *
 * Renders a flat config form from a declarative field list and exposes the
 * values as a plain object. A widget is chosen per field `type`
 * (string/password/number/bool/enum/textarea); values are read/written through
 * {@link getValues} / {@link setValues}. Intended to render a server-supplied UI
 * description (e.g. a plugin config schema) without bespoke per-schema code.
 */
export class SchemaForm extends Component<HTMLDivElement> {

    /**
     * Rendered fields keyed by their `key`, with value accessors.
     * @protected
     */
    protected _accessors: Map<string, SchemaFormAccessor> = new Map<string, SchemaFormAccessor>();

    /**
     * The field list last rendered.
     * @protected
     */
    protected _fields: SchemaFormField[] = [];

    /**
     * constructor
     * @param {ComponentType} element - Parent element the form is appended to.
     * @param {SchemaFormField[]} [fields] - Initial fields to render.
     */
    public constructor(element: ComponentType, fields?: SchemaFormField[]) {
        super();

        const telement = this._getAnyElement(element);

        this._element = jQuery<HTMLDivElement>('<div class="schemaform" />').appendTo(telement);

        if (fields) {
            this.setFields(fields);
        }
    }

    /**
     * Render the given fields, replacing any previously rendered ones.
     * @param {SchemaFormField[]} fields
     */
    public setFields(fields: SchemaFormField[]): void {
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
    protected _renderField(field: SchemaFormField): void {
        const group = new FormGroup(this, field.label);

        let accessor: SchemaFormAccessor;

        switch (field.type) {
            case 'bool': {
                const widget = new Switch(group, field.key, '');

                accessor = {
                    get: (): boolean => widget.isEnable(),
                    set: (value): void => widget.setEnable(Boolean(value)),
                    setReadOnly: (readonly): void => widget.setReadOnly(readonly)
                };
                break;
            }

            case 'number': {
                const widget = new InputBottemBorderOnly2(group, field.key, InputType.number);

                if (field.placeholder) {
                    widget.setPlaceholder(field.placeholder);
                }

                accessor = {
                    get: (): number => widget.getValueNum(),
                    set: (value): void => widget.setValueNum(Number(value)),
                    setReadOnly: (readonly): void => widget.setReadOnly(readonly)
                };
                break;
            }

            case 'enum': {
                const widget = new SelectBottemBorderOnly2(group);
                const options: SelectOption[] = (field.options ?? []).map((o) => ({
                    key: o.value,
                    value: o.label
                }));

                widget.setValues(options);

                accessor = {
                    get: (): string => widget.getSelectedValue(),
                    set: (value): void => widget.setSelectedValue(`${value ?? ''}`),
                    setReadOnly: (readonly): void => widget.setReadOnly(readonly)
                };
                break;
            }

            case 'textarea': {
                const widget = new Textarea(group, field.placeholder);

                accessor = {
                    get: (): string => widget.getValue(),
                    set: (value): void => widget.setValue(`${value ?? ''}`),
                    setReadOnly: (readonly): void => widget.setReadOnly(readonly)
                };
                break;
            }

            case 'password':
            case 'string':
            default: {
                const type = field.type === 'password' ? InputType.password : InputType.text;
                const widget = new InputBottemBorderOnly2(group, field.key, type);

                if (field.placeholder) {
                    widget.setPlaceholder(field.placeholder);
                }

                accessor = {
                    get: (): string => widget.getValue(),
                    set: (value): void => widget.setValue(`${value ?? ''}`),
                    setReadOnly: (readonly): void => widget.setReadOnly(readonly)
                };
                break;
            }
        }

        if (field.description) {
            jQuery<HTMLElement>('<small class="form-text text-muted" />')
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
    public setValues(values: Record<string, unknown>): void {
        for (const field of this._fields) {
            const accessor = this._accessors.get(field.key);

            if (!accessor) {
                continue;
            }

            if (Object.prototype.hasOwnProperty.call(values, field.key)) {
                accessor.set(values[field.key]);
            } else if (field.default !== undefined) {
                accessor.set(field.default);
            }
        }
    }

    /**
     * Read the current form values as a plain object keyed by field `key`.
     * @returns {Record<string, unknown>}
     */
    public getValues(): Record<string, unknown> {
        const out: Record<string, unknown> = {};

        for (const [key, accessor] of this._accessors) {
            out[key] = accessor.get();
        }

        return out;
    }

    /**
     * Set every field read-only (or editable again).
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        for (const [, accessor] of this._accessors) {
            accessor.setReadOnly(readonly);
        }
    }

}
