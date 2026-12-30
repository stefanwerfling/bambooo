import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
import { FormGroup } from './FormGroup';
/**
 * Field types of a form spec
 */
export declare enum FormFieldSpecType {
    text = "text",
    textarea = "textarea",
    number = "number",
    boolean = "boolean",
    date = "date",
    datetime = "datetime",
    select = "select",
    multiselect = "multiselect",
    user = "user",
    info = "info",
    file = "file"
}
/**
 * Choice of a select / multiselect field
 */
export type FormFieldSpecOption = {
    value: string;
    label: string;
};
/**
 * Field is shown when the value of an earlier field equals
 */
export type FormFieldSpecCondition = {
    key: string;
    equals: unknown;
};
/**
 * Field of a form spec
 */
export type FormFieldSpec = {
    /**
     * key in the values, a.b builds nested objects
     */
    key: string;
    type: FormFieldSpecType | `${FormFieldSpecType}`;
    label: string;
    help?: string;
    placeholder?: string;
    required?: boolean;
    /**
     * date / datetime: Unix ms or ISO string; multiselect: string[]
     */
    default?: unknown;
    options?: FormFieldSpecOption[];
    /**
     * number: value, text: length, multiselect / file: count, date: Unix ms
     */
    min?: number;
    max?: number;
    /**
     * RegExp source a text must match
     */
    pattern?: string;
    readOnly?: boolean;
    visibleIf?: FormFieldSpecCondition;
    /**
     * file: accept list and max. size of one file in bytes
     */
    accept?: string;
    maxSize?: number;
};
/**
 * Error of a field (key '' = the whole form)
 */
export type FormFieldError = {
    key: string;
    message: string;
};
/**
 * FormRenderer change callback
 */
export type FormRendererChangeFn = (values: Record<string, unknown>, key: string) => void;
/**
 * FormRenderer options
 */
export type FormRendererOptions = WidgetOptions & {
    fields?: FormFieldSpec[];
    values?: Record<string, unknown>;
    readOnly?: boolean;
    change?: FormRendererChangeFn;
};
/**
 * Rendered field
 */
type FormRendererEntry = {
    spec: FormFieldSpec;
    group: FormGroup;
    read: () => unknown;
    write: (value: unknown) => void;
    setReadOnly: (readOnly: boolean) => void;
};
/**
 * FormRenderer - renders a form from a field spec: one FormGroup per field, `visibleIf` conditions, read-only
 * fields, `getValues()` (typed values, nested for a.b keys), client-side `validate()` and `setErrors()` for errors
 * of a server.
 */
export declare class FormRenderer extends Widget implements IReadOnly {
    /**
     * fields
     * @protected
     * @member {FormFieldSpec[]}
     */
    protected _fields: FormFieldSpec[];
    /**
     * rendered fields by key
     * @protected
     * @member {Map<string, FormRendererEntry>}
     */
    protected _entries: Map<string, FormRendererEntry>;
    /**
     * form-wide error
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _alert: JQuery<HTMLDivElement>;
    /**
     * read-only state
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * change callback
     * @protected
     * @member {FormRendererChangeFn|null}
     */
    protected _onChange: FormRendererChangeFn | null;
    /**
     * Constructor
     * @param {FormRendererOptions} opt
     */
    constructor(opt?: FormRendererOptions);
    /**
     * Read a dotted path
     * @param {Record<string, unknown>} data
     * @param {string} key
     * @returns {unknown}
     */
    static getPath(data: Record<string, unknown>, key: string): unknown;
    /**
     * Write a dotted path (creates the objects along the path; __proto__ / prototype / constructor are ignored)
     * @param {Record<string, unknown>} data
     * @param {string} key
     * @param {unknown} value
     */
    static setPath(data: Record<string, unknown>, key: string, value: unknown): void;
    /**
     * Unix ms or a date string → 'YYYY-MM-DD' (UTC)
     * @param {unknown} value
     * @returns {string}
     */
    static toDateInput(value: unknown): string;
    /**
     * Unix ms or a date string → 'YYYY-MM-DDTHH:mm' (local time)
     * @param {unknown} value
     * @returns {string}
     */
    static toDateTimeInput(value: unknown): string;
    /**
     * Set the fields (renders the form again, values are reset to the defaults)
     * @param {FormFieldSpec[]} fields
     */
    setFields(fields: FormFieldSpec[]): void;
    /**
     * Return the fields
     * @returns {FormFieldSpec[]}
     */
    getFields(): FormFieldSpec[];
    /**
     * Return the group of a field
     * @param {string} key
     * @returns {FormGroup|null}
     */
    getGroup(key: string): FormGroup | null;
    /**
     * Set values (missing keys keep their value; read-only fields keep their default)
     * @param {Record<string, unknown>} values
     */
    setValues(values: Record<string, unknown>): void;
    /**
     * Values of the visible fields: text as string, number as number, boolean, date / datetime as Unix ms,
     * select as string, multiselect as string[], file as File[]; empty fields (also empty lists) are left out
     * @returns {Record<string, unknown>}
     */
    getValues(): Record<string, unknown>;
    /**
     * Check the visible fields (required, number, length, pattern, count, files), show and return the errors
     * @returns {FormFieldError[]}
     */
    validate(): FormFieldError[];
    /**
     * Show errors (e.g. of the server); unknown keys and key '' are shown above the form
     * @param {FormFieldError[]} errors
     */
    setErrors(errors: FormFieldError[]): void;
    /**
     * Remove all errors
     */
    clearErrors(): void;
    /**
     * Set the change callback
     * @param {FormRendererChangeFn|null} onChange
     */
    setChangeFn(onChange: FormRendererChangeFn | null): void;
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly(): boolean;
    /**
     * Field is shown for the values read so far (conditions refer to earlier fields)
     * @param {FormFieldSpec} spec
     * @param {Record<string, unknown>} values
     * @returns {boolean}
     * @protected
     */
    protected _isVisible(spec: FormFieldSpec, values: Record<string, unknown>): boolean;
    /**
     * Show / hide the fields by their conditions
     * @protected
     */
    protected _updateVisibility(): void;
    /**
     * A field changed
     * @param {string} key
     * @protected
     */
    protected _changed(key: string): void;
    /**
     * Check one value
     * @param {FormRendererEntry} entry
     * @param {unknown} value
     * @returns {string|null}
     * @protected
     */
    protected _check(entry: FormRendererEntry, value: unknown): string | null;
    /**
     * Text node of a label (never parsed as HTML)
     * @param {string} text
     * @returns {JQuery}
     * @protected
     */
    protected _text(text: string): JQuery;
    /**
     * Create the group and widget of a field
     * @param {FormFieldSpec} spec
     * @returns {FormRendererEntry}
     * @protected
     */
    protected _createEntry(spec: FormFieldSpec): FormRendererEntry;
    /**
     * Entry of a widget with read-only support
     * @param {FormFieldSpec} spec
     * @param {FormGroup} group
     * @param {IReadOnly} widget
     * @param {() => unknown} read
     * @param {(value: unknown) => void} write
     * @returns {FormRendererEntry}
     * @protected
     */
    protected _entryOf(spec: FormFieldSpec, group: FormGroup, widget: IReadOnly, read: () => unknown, write: (value: unknown) => void): FormRendererEntry;
}
export {};
