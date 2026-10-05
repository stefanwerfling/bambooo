import { Component, ComponentType } from '../../Component.js';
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
    default?: string | number | boolean;
    options?: {
        value: string;
        label: string;
    }[];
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
export declare class SchemaForm extends Component<HTMLDivElement> {
    /**
     * Rendered fields keyed by their `key`, with value accessors.
     * @protected
     */
    protected _accessors: Map<string, SchemaFormAccessor>;
    /**
     * The field list last rendered.
     * @protected
     */
    protected _fields: SchemaFormField[];
    /**
     * constructor
     * @param {ComponentType} element - Parent element the form is appended to.
     * @param {SchemaFormField[]} [fields] - Initial fields to render.
     */
    constructor(element: ComponentType, fields?: SchemaFormField[]);
    /**
     * Render the given fields, replacing any previously rendered ones.
     * @param {SchemaFormField[]} fields
     */
    setFields(fields: SchemaFormField[]): void;
    /**
     * Render a single field: a {@link FormGroup} with the matching widget and an
     * optional help text, and register its value accessor.
     * @protected
     * @param {SchemaFormField} field
     */
    protected _renderField(field: SchemaFormField): void;
    /**
     * Fill the form from a value object (keyed by field `key`). Missing keys fall
     * back to the field default.
     * @param {Record<string, unknown>} values
     */
    setValues(values: Record<string, unknown>): void;
    /**
     * Read the current form values as a plain object keyed by field `key`.
     * @returns {Record<string, unknown>}
     */
    getValues(): Record<string, unknown>;
    /**
     * Set every field read-only (or editable again).
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
}
export {};
