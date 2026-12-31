import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {FileInput} from './FileInput';
import {FormGroup} from './FormGroup';
import {Input, InputType} from './Input';
import {Multiple} from './Multiple';
import {Select} from './Select';
import {Switch} from './Switch';
import {Textarea} from './Textarea';
import {Lang} from '../../../Lang/Lang';

/**
 * Field types of a form spec
 */
export enum FormFieldSpecType {
    text = 'text',
    textarea = 'textarea',
    number = 'number',
    boolean = 'boolean',
    date = 'date',
    datetime = 'datetime',
    select = 'select',
    multiselect = 'multiselect',
    user = 'user',
    info = 'info',
    file = 'file'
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
    type: FormFieldSpecType|`${FormFieldSpecType}`;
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
export class FormRenderer extends Widget implements IReadOnly {

    /**
     * fields
     * @protected
     * @member {FormFieldSpec[]}
     */
    protected _fields: FormFieldSpec[] = [];

    /**
     * rendered fields by key
     * @protected
     * @member {Map<string, FormRendererEntry>}
     */
    protected _entries: Map<string, FormRendererEntry> = new Map();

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
    protected _readOnly: boolean = false;

    /**
     * change callback
     * @protected
     * @member {FormRendererChangeFn|null}
     */
    protected _onChange: FormRendererChangeFn|null = null;

    /**
     * Constructor
     * @param {FormRendererOptions} opt
     */
    public constructor(opt?: FormRendererOptions) {
        let options: FormRendererOptions = {};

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

        options.class = ['bambooo-form-renderer'].concat(options.class);

        super(options);

        this._alert = jQuery<HTMLDivElement>('<div class="alert alert-danger" role="alert"/>').hide().appendTo(this._element);
        this._readOnly = options.readOnly === true;

        if (options.change !== undefined) {
            this._onChange = options.change;
        }

        if (options.fields !== undefined) {
            this.setFields(options.fields);
        }

        if (options.values !== undefined) {
            this.setValues(options.values);
        }
    }

    /**
     * Read a dotted path
     * @param {Record<string, unknown>} data
     * @param {string} key
     * @returns {unknown}
     */
    public static getPath(data: Record<string, unknown>, key: string): unknown {
        let current: unknown = data;

        for (const part of key.split('.')) {
            if (current === null || typeof current !== 'object' || !Object.prototype.hasOwnProperty.call(current, part)) {
                return undefined;
            }

            current = (current as Record<string, unknown>)[part];
        }

        return current;
    }

    /**
     * Write a dotted path (creates the objects along the path; __proto__ / prototype / constructor are ignored)
     * @param {Record<string, unknown>} data
     * @param {string} key
     * @param {unknown} value
     */
    public static setPath(data: Record<string, unknown>, key: string, value: unknown): void {
        const parts = key.split('.');

        if (parts.some((p: string): boolean => p === '__proto__' || p === 'prototype' || p === 'constructor')) {
            return;
        }

        let current = data;

        for (const part of parts.slice(0, -1)) {
            const next = current[part];

            if (next === null || typeof next !== 'object' || Array.isArray(next)) {
                current[part] = {};
            }

            current = current[part] as Record<string, unknown>;
        }

        current[parts[parts.length - 1]] = value;
    }

    /**
     * Unix ms or a date string → 'YYYY-MM-DD' (UTC)
     * @param {unknown} value
     * @returns {string}
     */
    public static toDateInput(value: unknown): string {
        const ms = typeof value === 'string' ? Date.parse(value) : value;

        if (typeof ms !== 'number' || !Number.isFinite(ms)) {
            return '';
        }

        return new Date(ms).toISOString().slice(0, 10);
    }

    /**
     * Unix ms or a date string → 'YYYY-MM-DDTHH:mm' (local time)
     * @param {unknown} value
     * @returns {string}
     */
    public static toDateTimeInput(value: unknown): string {
        const ms = typeof value === 'string' ? Date.parse(value) : value;

        if (typeof ms !== 'number' || !Number.isFinite(ms)) {
            return '';
        }

        const d = new Date(ms);
        const p = (n: number): string => `${n}`.padStart(2, '0');

        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
    }

    /**
     * Set the fields (renders the form again, values are reset to the defaults)
     * @param {FormFieldSpec[]} fields
     */
    public setFields(fields: FormFieldSpec[]): void {
        for (const entry of this._entries.values()) {
            entry.group.getElement().remove();
        }

        this._entries.clear();
        this._fields = fields;
        this.clearErrors();

        for (const spec of fields) {
            const entry = this._createEntry(spec);

            entry.group.appendTo(this._element);

            if (spec.default !== undefined) {
                entry.write(spec.default);
            }

            entry.setReadOnly(this._readOnly || spec.readOnly === true);
            this._entries.set(spec.key, entry);
        }

        this._updateVisibility();
    }

    /**
     * Return the fields
     * @returns {FormFieldSpec[]}
     */
    public getFields(): FormFieldSpec[] {
        return this._fields;
    }

    /**
     * Return the group of a field
     * @param {string} key
     * @returns {FormGroup|null}
     */
    public getGroup(key: string): FormGroup|null {
        return this._entries.get(key)?.group ?? null;
    }

    /**
     * Set values (missing keys keep their value; read-only fields keep their default)
     * @param {Record<string, unknown>} values
     */
    public setValues(values: Record<string, unknown>): void {
        for (const entry of this._entries.values()) {
            if (entry.spec.readOnly === true || entry.spec.type === FormFieldSpecType.info) {
                continue;
            }

            const value = FormRenderer.getPath(values, entry.spec.key);

            if (value !== undefined) {
                entry.write(value);
            }
        }

        this._updateVisibility();
    }

    /**
     * Values of the visible fields: text as string, number as number, boolean, date / datetime as Unix ms,
     * select as string, multiselect as string[], file as File[]; empty fields (also empty lists) are left out
     * @returns {Record<string, unknown>}
     */
    public getValues(): Record<string, unknown> {
        const values: Record<string, unknown> = {};

        for (const entry of this._entries.values()) {
            if (entry.spec.type === FormFieldSpecType.info || !this._isVisible(entry.spec, values)) {
                continue;
            }

            const value = entry.read();

            if (value !== undefined) {
                FormRenderer.setPath(values, entry.spec.key, value);
            }
        }

        return values;
    }

    /**
     * Check the visible fields (required, number, length, pattern, count, files), show and return the errors
     * @returns {FormFieldError[]}
     */
    public validate(): FormFieldError[] {
        const errors: FormFieldError[] = [];
        const values = this.getValues();

        for (const entry of this._entries.values()) {
            const spec = entry.spec;

            if (spec.type === FormFieldSpecType.info || entry.group.getElement().is('.d-none')) {
                continue;
            }

            const message = this._check(entry, FormRenderer.getPath(values, spec.key));

            if (message !== null) {
                errors.push({key: spec.key, message: message});
            }
        }

        this.setErrors(errors);

        return errors;
    }

    /**
     * Show errors (e.g. of the server); unknown keys and key '' are shown above the form
     * @param {FormFieldError[]} errors
     */
    public setErrors(errors: FormFieldError[]): void {
        this.clearErrors();

        const general: string[] = [];

        for (const error of errors) {
            const entry = this._entries.get(error.key);

            if (entry === undefined || error.key === '') {
                general.push(error.message);
            } else {
                entry.group.setError(error.message);
            }
        }

        if (general.length > 0) {
            this._alert.text(general.join('\n')).css('white-space', 'pre-line').show();
        }
    }

    /**
     * Remove all errors
     */
    public clearErrors(): void {
        for (const entry of this._entries.values()) {
            entry.group.clearError();
        }

        this._alert.text('').hide();
    }

    /**
     * Set the change callback
     * @param {FormRendererChangeFn|null} onChange
     */
    public setChangeFn(onChange: FormRendererChangeFn|null): void {
        this._onChange = onChange;
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this._readOnly = readonly;

        for (const entry of this._entries.values()) {
            entry.setReadOnly(readonly || entry.spec.readOnly === true);
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._readOnly;
    }

    /**
     * Field is shown for the values read so far (conditions refer to earlier fields)
     * @param {FormFieldSpec} spec
     * @param {Record<string, unknown>} values
     * @returns {boolean}
     * @protected
     */
    protected _isVisible(spec: FormFieldSpec, values: Record<string, unknown>): boolean {
        if (spec.visibleIf === undefined) {
            return true;
        }

        return JSON.stringify(FormRenderer.getPath(values, spec.visibleIf.key) ?? null) === JSON.stringify(spec.visibleIf.equals ?? null);
    }

    /**
     * Show / hide the fields by their conditions
     * @protected
     */
    protected _updateVisibility(): void {
        const values: Record<string, unknown> = {};

        for (const entry of this._entries.values()) {
            const visible = this._isVisible(entry.spec, values);

            entry.group.getElement().toggleClass('d-none', !visible);

            if (visible && entry.spec.type !== FormFieldSpecType.info) {
                const value = entry.read();

                if (value !== undefined) {
                    FormRenderer.setPath(values, entry.spec.key, value);
                }
            }
        }
    }

    /**
     * A field changed
     * @param {string} key
     * @protected
     */
    protected _changed(key: string): void {
        this._updateVisibility();
        this._entries.get(key)?.group.clearError();

        if (this._onChange !== null) {
            this._onChange(this.getValues(), key);
        }
    }

    /**
     * Check one value
     * @param {FormRendererEntry} entry
     * @param {unknown} value
     * @returns {string|null}
     * @protected
     */
    protected _check(entry: FormRendererEntry, value: unknown): string|null {
        const spec = entry.spec;

        const empty = value === undefined || value === false && spec.type === FormFieldSpecType.boolean ||
            Array.isArray(value) && value.length === 0;

        if (empty) {
            return spec.required === true && spec.readOnly !== true ? Lang.t('Required') : null;
        }

        switch (spec.type) {
            case FormFieldSpecType.number:
                if (typeof value !== 'number') {
                    return Lang.t('Expected a number');
                }

                if (spec.min !== undefined && value < spec.min) {
                    return Lang.t('At least %s', spec.min);
                }

                if (spec.max !== undefined && value > spec.max) {
                    return Lang.t('At most %s', spec.max);
                }
                break;

            case FormFieldSpecType.text:
            case FormFieldSpecType.textarea:
            case FormFieldSpecType.user: {
                const text = `${value}`;

                if (spec.min !== undefined && text.length < spec.min) {
                    return Lang.t('At least %s characters', spec.min);
                }

                if (spec.max !== undefined && text.length > spec.max) {
                    return Lang.t('At most %s characters', spec.max);
                }

                if (spec.pattern !== undefined) {
                    try {
                        if (!new RegExp(spec.pattern, 'u').test(text)) {
                            return Lang.t('Invalid format');
                        }
                    } catch {
                        return null;
                    }
                }
                break;
            }

            case FormFieldSpecType.multiselect:
            case FormFieldSpecType.file: {
                const count = (value as unknown[]).length;

                if (spec.min !== undefined && count < spec.min) {
                    return Lang.t('Choose at least %s', spec.min);
                }

                if (spec.max !== undefined && count > spec.max) {
                    return Lang.t('Choose at most %s', spec.max);
                }

                if (spec.type === FormFieldSpecType.file) {
                    const input = entry.group.getElement().find('input[type=file]');

                    if (input.length > 0) {
                        return (input.data('bambooo-file-input') as FileInput).validate(value as File[]);
                    }
                }
                break;
            }

            case FormFieldSpecType.date:
            case FormFieldSpecType.datetime:
                if (spec.min !== undefined && (value as number) < spec.min) {
                    return Lang.t('Date is too early');
                }

                if (spec.max !== undefined && (value as number) > spec.max) {
                    return Lang.t('Date is too late');
                }
                break;
        }

        return null;
    }

    /**
     * Text node of a label (never parsed as HTML)
     * @param {string} text
     * @returns {JQuery}
     * @protected
     */
    protected _text(text: string): JQuery {
        return jQuery('<span/>').text(text);
    }

    /**
     * Create the group and widget of a field
     * @param {FormFieldSpec} spec
     * @returns {FormRendererEntry}
     * @protected
     */
    protected _createEntry(spec: FormFieldSpec): FormRendererEntry {
        const isBool = spec.type === FormFieldSpecType.boolean;
        const isInfo = spec.type === FormFieldSpecType.info;
        const group = new FormGroup(isBool || isInfo ? {} : {label: this._text(spec.label), required: spec.required === true});
        const changed = (): void => this._changed(spec.key);
        const noop = (): void => {};
        let entry: FormRendererEntry;

        group.getElement().attr('data-key', spec.key);

        switch (spec.type) {
            case FormFieldSpecType.textarea: {
                const textarea = new Textarea({change: changed});

                textarea.appendTo(group);
                entry = this._entryOf(spec, group, textarea, (): unknown => textarea.getValue() === '' ? undefined : textarea.getValue(),
                    (v: unknown): void => textarea.setValue(v === null || v === undefined ? '' : `${v}`));
                break;
            }

            case FormFieldSpecType.number: {
                const input = new Input({type: InputType.number, change: changed});

                if (spec.min !== undefined) {
                    input.getInputElement().attr('min', `${spec.min}`);
                }

                if (spec.max !== undefined) {
                    input.getInputElement().attr('max', `${spec.max}`);
                }

                input.appendTo(group);
                entry = this._entryOf(spec, group, input, (): unknown => {
                    const raw = input.getValue().trim();

                    if (raw === '') {
                        return undefined;
                    }

                    const num = Number(raw);

                    return Number.isFinite(num) ? num : raw;
                }, (v: unknown): void => input.setValue(v === null || v === undefined ? '' : `${v}`));
                break;
            }

            case FormFieldSpecType.boolean: {
                const sw = new Switch({label: this._text(spec.label), change: changed});

                sw.appendTo(group);
                entry = this._entryOf(spec, group, sw, (): unknown => sw.isEnable(), (v: unknown): void => sw.setEnable(v === true || v === 'true'));
                break;
            }

            case FormFieldSpecType.date:
            case FormFieldSpecType.datetime: {
                const isDate = spec.type === FormFieldSpecType.date;
                const input = new Input({type: isDate ? InputType.date : InputType.datetime, change: changed});

                input.appendTo(group);
                entry = this._entryOf(spec, group, input, (): unknown => {
                    const raw = input.getValue();

                    if (raw === '') {
                        return undefined;
                    }

                    // date: UTC midnight; datetime-local: local time
                    const ms = isDate ? Date.parse(`${raw}T00:00:00Z`) : new Date(raw).getTime();

                    return Number.isFinite(ms) ? ms : undefined;
                }, (v: unknown): void => input.setValue(isDate ? FormRenderer.toDateInput(v) : FormRenderer.toDateTimeInput(v)));
                break;
            }

            case FormFieldSpecType.select: {
                const select = new Select({values: [{key: '', value: ''}].concat((spec.options ?? []).map((o: FormFieldSpecOption): {key: string; value: string;} => ({key: o.value, value: o.label})))});

                select.getElement().addClass('form-select').on('change.bambooo', changed);
                select.appendTo(group);
                entry = this._entryOf(spec, group, select, (): unknown => {
                    const raw = select.getElement().val();

                    return raw === '' || raw === null || raw === undefined ? undefined : `${raw}`;
                }, (v: unknown): void => {
                    select.getElement().val(v === null || v === undefined ? '' : `${v}`);
                });
                break;
            }

            case FormFieldSpecType.multiselect: {
                const multiple = new Multiple({values: (spec.options ?? []).map((o: FormFieldSpecOption): {key: string; value: string;} => ({key: o.value, value: o.label}))});

                multiple.getElement().on('change.bambooo', changed);
                multiple.appendTo(group);
                entry = this._entryOf(spec, group, multiple, (): unknown => multiple.getValue().length === 0 ? undefined : multiple.getValue(), (v: unknown): void => {
                    multiple.setValue(Array.isArray(v) ? v.map((x: unknown): string => `${x}`) : []);
                });
                break;
            }

            case FormFieldSpecType.file: {
                const file = new FileInput({
                    accept: spec.accept,
                    multiple: spec.max === undefined || spec.max > 1,
                    maxSize: spec.maxSize,
                    maxFiles: spec.max,
                    change: changed
                });

                file.getElement().data('bambooo-file-input', file);
                file.appendTo(group);
                entry = this._entryOf(spec, group, file, (): unknown => file.getFiles().length === 0 ? undefined : file.getFiles(), (v: unknown): void => {
                    if (v === null || v === undefined) {
                        file.clear();
                    }
                });
                break;
            }

            case FormFieldSpecType.info: {
                group.getElement().addClass('bambooo-form-info');
                jQuery('<div class="fw-semibold"/>').text(spec.label).appendTo(group.getElement());

                const text = jQuery('<div class="text-body-secondary" style="white-space: pre-line"/>').appendTo(group.getElement());

                entry = {
                    spec: spec,
                    group: group,
                    read: (): unknown => undefined,
                    write: (v: unknown): void => {
                        text.text(v === null || v === undefined ? '' : `${v}`);
                    },
                    setReadOnly: noop
                };
                break;
            }

            default: {
                const input = new Input({type: InputType.text, change: changed});

                input.appendTo(group);
                entry = this._entryOf(spec, group, input, (): unknown => input.getValue() === '' ? undefined : input.getValue(),
                    (v: unknown): void => input.setValue(v === null || v === undefined ? '' : `${v}`));

                if (spec.placeholder === undefined && spec.type === FormFieldSpecType.user) {
                    input.setPlaceholder(Lang.t('User name'));
                }
            }
        }

        if (spec.placeholder !== undefined) {
            group.getElement().find('input, textarea').first().attr('placeholder', spec.placeholder);
        }

        if (spec.help !== undefined && spec.help !== '') {
            group.setHelp(spec.help);
        }

        return entry;
    }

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
    protected _entryOf(
        spec: FormFieldSpec,
        group: FormGroup,
        widget: IReadOnly,
        read: () => unknown,
        write: (value: unknown) => void
    ): FormRendererEntry {
        return {
            spec: spec,
            group: group,
            read: read,
            write: write,
            setReadOnly: (readOnly: boolean): void => widget.setReadOnly(readOnly)
        };
    }

}
