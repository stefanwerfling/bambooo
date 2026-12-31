import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {FormFieldSpec, FormFieldSpecOption, FormFieldSpecType, FormRenderer} from './FormRenderer';
import {Lang} from '../../../Lang/Lang';

/**
 * Problem of a field spec
 */
export type FormDesignerProblem = {
    index: number;
    key: string;
    message: string;
};

/**
 * Change callback (the current field list)
 */
export type FormDesignerChangeFn = (fields: FormFieldSpec[]) => void;

/**
 * FormDesigner options
 */
export type FormDesignerOptions = WidgetOptions & {
    fields?: FormFieldSpec[];
    readOnly?: boolean;
    change?: FormDesignerChangeFn;

    /**
     * Field types offered, default all
     */
    types?: (FormFieldSpecType|`${FormFieldSpecType}`)[];

    /**
     * Show the live preview, default true
     */
    preview?: boolean;
};

/**
 * Field properties per type (key, type and label always)
 */
const PROPS: Record<string, string[]> = {
    text: ['help', 'placeholder', 'required', 'readOnly', 'default', 'min', 'max', 'pattern', 'visibleIf'],
    textarea: ['help', 'placeholder', 'required', 'readOnly', 'default', 'min', 'max', 'pattern', 'visibleIf'],
    user: ['help', 'placeholder', 'required', 'readOnly', 'default', 'visibleIf'],
    number: ['help', 'placeholder', 'required', 'readOnly', 'default', 'min', 'max', 'visibleIf'],
    boolean: ['help', 'readOnly', 'default', 'visibleIf'],
    date: ['help', 'required', 'readOnly', 'visibleIf'],
    datetime: ['help', 'required', 'readOnly', 'visibleIf'],
    select: ['help', 'required', 'readOnly', 'default', 'options', 'visibleIf'],
    multiselect: ['help', 'required', 'readOnly', 'options', 'min', 'max', 'visibleIf'],
    info: ['default', 'visibleIf'],
    file: ['help', 'required', 'accept', 'maxSize', 'max', 'visibleIf']
};

/**
 * Meaning of min / max per type
 */
const RANGE: Record<string, string> = {
    text: 'length',
    textarea: 'length',
    number: 'value',
    multiselect: 'count',
    file: 'count'
};

/**
 * Key of a field (dotted paths allowed)
 */
const KEY = /^[A-Za-z_][A-Za-z0-9_-]*(\.[A-Za-z_][A-Za-z0-9_-]*)*$/u;

/**
 * FormDesigner - edits a field spec (`FormFieldSpec[]`, the input of FormRenderer): field list (add, select, move,
 * remove), the properties of the selected field (by type: options, range, pattern, default, condition, …) and a
 * live preview. Properties it does not know stay in the spec.
 */
export class FormDesigner extends Widget implements IReadOnly {

    /**
     * fields
     * @protected
     * @member {FormFieldSpec[]}
     */
    protected _fields: FormFieldSpec[] = [];

    /**
     * selected index (-1: none)
     * @protected
     * @member {number}
     */
    protected _selected: number = -1;

    /**
     * offered types
     * @protected
     * @member {string[]}
     */
    protected _types: string[];

    /**
     * read-only state
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean = false;

    /**
     * change callback
     * @protected
     * @member {FormDesignerChangeFn|null}
     */
    protected _onChange: FormDesignerChangeFn|null = null;

    /**
     * field list
     * @protected
     * @member {JQuery}
     */
    protected _list: JQuery;

    /**
     * add bar
     * @protected
     * @member {JQuery}
     */
    protected _addBar: JQuery;

    /**
     * property editor
     * @protected
     * @member {JQuery}
     */
    protected _editor: JQuery;

    /**
     * problems
     * @protected
     * @member {JQuery}
     */
    protected _problems: JQuery;

    /**
     * preview
     * @protected
     * @member {FormRenderer|null}
     */
    protected _preview: FormRenderer|null = null;

    /**
     * Constructor
     * @param {FormDesignerOptions} opt
     */
    public constructor(opt?: FormDesignerOptions) {
        let options: FormDesignerOptions = {};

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

        options.class = ['bambooo-form-designer', 'row', 'g-3'].concat(options.class);

        super(options);

        this._readOnly = options.readOnly === true;
        this._types = (options.types ?? Object.values(FormFieldSpecType)).map(String);

        if (options.change !== undefined) {
            this._onChange = options.change;
        }

        const showPreview = options.preview !== false;
        const left = jQuery('<div/>').addClass(showPreview ? 'col-lg-7' : 'col-12').appendTo(this._element);

        this._list = jQuery('<div class="list-group mb-2 bambooo-form-designer-list"/>').appendTo(left);
        this._addBar = jQuery('<div class="d-flex gap-2 mb-3"/>').appendTo(left);
        this._problems = jQuery('<div class="alert alert-warning py-2 small" role="alert"/>').hide().appendTo(left);
        this._editor = jQuery('<div class="border rounded p-3 bambooo-form-designer-editor"/>').appendTo(left);

        if (showPreview) {
            const right = jQuery('<div class="col-lg-5"/>').appendTo(this._element);

            jQuery('<div class="small text-body-secondary mb-2"/>').text(Lang.t('Preview')).appendTo(right);

            const box = jQuery('<div class="border rounded p-3 bambooo-form-designer-preview"/>').appendTo(right);

            this._preview = new FormRenderer();
            this._preview.appendTo(box);
        }

        this._buildAddBar();
        this.setFields(options.fields ?? []);
    }

    /**
     * Display name of a field type: the translation of "type:<type>" when the language has one, else the type
     * @param {string} type
     * @returns {string}
     */
    public static typeLabel(type: string): string {
        const key = `type:${type}`;
        const label = Lang.t(key);

        return label === key ? type : label;
    }

    /**
     * Problems of a field list (empty: fine)
     * @param {FormFieldSpec[]} fields
     * @returns {FormDesignerProblem[]}
     */
    public static check(fields: FormFieldSpec[]): FormDesignerProblem[] {
        const problems: FormDesignerProblem[] = [];
        const seen = new Set<string>();
        const add = (index: number, key: string, message: string): void => {
            problems.push({index: index, key: key, message: message});
        };

        fields.forEach((field: FormFieldSpec, index: number): void => {
            const key = typeof field.key === 'string' ? field.key : '';

            if (!KEY.test(key)) {
                add(index, key, Lang.t('"%s" is not a valid key (letters, digits, _, -, dotted paths)', key));
            } else if (seen.has(key)) {
                add(index, key, Lang.t('the key "%s" is used twice', key));
            }

            seen.add(key);

            if (typeof field.label !== 'string' || field.label.trim() === '') {
                add(index, key, Lang.t('the label is empty'));
            }

            if ((field.type === 'select' || field.type === 'multiselect') && (field.options ?? []).length === 0) {
                add(index, key, Lang.t('a select needs options'));
            }

            const values = new Set<string>();

            for (const option of field.options ?? []) {
                if (option.value === '') {
                    add(index, key, Lang.t('an option has an empty value'));
                } else if (values.has(option.value)) {
                    add(index, key, Lang.t('the option "%s" is used twice', option.value));
                }

                values.add(option.value);
            }

            if (field.min !== undefined && field.max !== undefined && field.min > field.max) {
                add(index, key, Lang.t('min is greater than max'));
            }

            if (field.pattern !== undefined) {
                try {
                    RegExp(field.pattern, 'u');
                } catch {
                    add(index, key, Lang.t('the pattern is not a valid regular expression'));
                }
            }

            if (field.visibleIf !== undefined) {
                const ref = fields.findIndex((f: FormFieldSpec): boolean => f.key === field.visibleIf?.key);

                if (ref < 0 || ref >= index) {
                    add(index, key, Lang.t('the condition needs an earlier field "%s"', field.visibleIf.key));
                }
            }
        });

        return problems;
    }

    /**
     * Set the fields (copies, selects the first)
     * @param {FormFieldSpec[]} fields
     */
    public setFields(fields: FormFieldSpec[]): void {
        this._fields = fields.map((f: FormFieldSpec): FormFieldSpec => FormDesigner._clone(f));
        this._selected = this._fields.length > 0 ? 0 : -1;
        this._renderAll();
    }

    /**
     * Current fields (copies)
     * @returns {FormFieldSpec[]}
     */
    public getFields(): FormFieldSpec[] {
        return this._fields.map((f: FormFieldSpec): FormFieldSpec => FormDesigner._clone(f));
    }

    /**
     * Problems of the current fields
     * @returns {FormDesignerProblem[]}
     */
    public validate(): FormDesignerProblem[] {
        return FormDesigner.check(this._fields);
    }

    /**
     * Select a field
     * @param {number} index
     */
    public select(index: number): void {
        this._selected = index >= 0 && index < this._fields.length ? index : -1;
        this._renderList();
        this._renderEditor();
    }

    /**
     * Selected index (-1: none)
     * @returns {number}
     */
    public getSelected(): number {
        return this._selected;
    }

    /**
     * Add a field of a type (selected afterwards)
     * @param {string} type
     * @returns {FormFieldSpec}
     */
    public addField(type: FormFieldSpecType|`${FormFieldSpecType}`): FormFieldSpec {
        let n = this._fields.length + 1;

        while (this._fields.some((f: FormFieldSpec): boolean => f.key === `field${n}`)) {
            n++;
        }

        const field: FormFieldSpec = {key: `field${n}`, type: type, label: Lang.t('Field %s', n)};

        if (type === 'select' || type === 'multiselect') {
            field.options = [{value: 'a', label: Lang.t('Option %s', 'A')}, {value: 'b', label: Lang.t('Option %s', 'B')}];
        }

        if (type === 'info') {
            field.default = Lang.t('Text');
        }

        this._fields.push(field);
        this._selected = this._fields.length - 1;
        this._changed(true);

        return field;
    }

    /**
     * Remove a field
     * @param {number} index
     */
    public removeField(index: number): void {
        if (index < 0 || index >= this._fields.length) {
            return;
        }

        this._fields.splice(index, 1);

        if (this._selected >= this._fields.length) {
            this._selected = this._fields.length - 1;
        }

        this._changed(true);
    }

    /**
     * Move a field
     * @param {number} index
     * @param {number} delta -1 up, 1 down
     */
    public moveField(index: number, delta: number): void {
        const to = index + delta;

        if (index < 0 || index >= this._fields.length || to < 0 || to >= this._fields.length) {
            return;
        }

        const [field] = this._fields.splice(index, 1);

        this._fields.splice(to, 0, field!);

        if (this._selected === index) {
            this._selected = to;
        } else if (this._selected === to) {
            this._selected = index;
        }

        this._changed(true);
    }

    /**
     * Change a property of a field (undefined / '' removes it); type changes drop properties the new type has not
     * @param {number} index
     * @param {string} prop
     * @param {unknown} value
     */
    public setProp(index: number, prop: string, value: unknown): void {
        const field = this._fields[index];

        if (field === undefined) {
            return;
        }

        const target = field as unknown as Record<string, unknown>;

        if (prop === 'key' || prop === 'label' || prop === 'type') {
            target[prop] = value === undefined ? '' : value;
        } else if (value === undefined || value === '') {
            delete target[prop];
        } else {
            target[prop] = value;
        }

        if (prop === 'type') {
            FormDesigner._fitType(field);
        }

        this._changed(prop === 'type');
    }

    /**
     * Preview renderer (null without preview)
     * @returns {FormRenderer|null}
     */
    public getPreview(): FormRenderer|null {
        return this._preview;
    }

    /**
     * Set change callback
     * @param {FormDesignerChangeFn|null} onChange
     */
    public setChangeFn(onChange: FormDesignerChangeFn|null): void {
        this._onChange = onChange;
    }

    /**
     * Set read-only
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this._readOnly = readonly;
        this._renderAll();
    }

    /**
     * Is read-only
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._readOnly;
    }

    /**
     * Copy of a field
     * @param {FormFieldSpec} field
     * @returns {FormFieldSpec}
     * @protected
     */
    protected static _clone(field: FormFieldSpec): FormFieldSpec {
        return JSON.parse(JSON.stringify(field)) as FormFieldSpec;
    }

    /**
     * Drop properties the type of a field has not
     * @param {FormFieldSpec} field
     * @protected
     */
    protected static _fitType(field: FormFieldSpec): void {
        const allowed = PROPS[field.type] ?? [];
        const target = field as unknown as Record<string, unknown>;

        for (const prop of Object.values(PROPS).flat()) {
            if (!allowed.includes(prop)) {
                delete target[prop];
            }
        }

        // a default of another type does not fit
        delete target.default;

        if ((field.type === 'select' || field.type === 'multiselect') && field.options === undefined) {
            field.options = [{value: 'a', label: Lang.t('Option %s', 'A')}];
        }
    }

    /**
     * After a change
     * @param {boolean} full render the editor again
     * @protected
     */
    protected _changed(full: boolean): void {
        this._renderList();

        if (full) {
            this._renderEditor();
        }

        this._renderPreview();
        this._renderProblems();

        if (this._onChange !== null) {
            this._onChange(this.getFields());
        }
    }

    /**
     * Render everything
     * @protected
     */
    protected _renderAll(): void {
        this._addBar.toggleClass('d-none', this._readOnly);
        this._renderList();
        this._renderEditor();
        this._renderPreview();
        this._renderProblems();
    }

    /**
     * Add bar: type select + button
     * @protected
     */
    protected _buildAddBar(): void {
        const select = jQuery('<select class="form-select form-select-sm" style="max-width: 14rem"/>').appendTo(this._addBar);

        for (const type of this._types) {
            jQuery('<option/>').val(type).text(FormDesigner.typeLabel(type)).appendTo(select);
        }

        const button = jQuery('<button type="button" class="btn btn-sm btn-outline-primary"/>').appendTo(this._addBar);

        button.append(jQuery('<i class="fa-solid fa-plus"/>'), ' ', jQuery('<span/>').text(Lang.t('Add field')));
        button.on('click', (): void => {
            this.addField(`${select.val()}` as FormFieldSpecType);
        });
    }

    /**
     * Field list
     * @protected
     */
    protected _renderList(): void {
        this._list.empty();

        if (this._fields.length === 0) {
            jQuery('<div class="list-group-item text-body-secondary small"/>').text(Lang.t('No fields yet.')).appendTo(this._list);
            return;
        }

        const problems = new Set(this.validate().map((p: FormDesignerProblem): number => p.index));

        this._fields.forEach((field: FormFieldSpec, index: number): void => {
            const item = jQuery('<div class="list-group-item list-group-item-action d-flex align-items-center gap-2" role="button"/>')
            .attr('data-index', `${index}`)
            .toggleClass('active', index === this._selected)
            .appendTo(this._list);

            const text = jQuery('<div class="flex-grow-1 text-truncate"/>').appendTo(item);

            jQuery('<span class="fw-semibold"/>').text(field.label === '' ? Lang.t('(no label)') : field.label).appendTo(text);
            text.append(' ');
            jQuery('<span class="small opacity-75"/>').text(field.key).appendTo(text);

            if (field.required === true) {
                jQuery('<span class="text-danger ms-1"/>').text('*').appendTo(text);
            }

            if (problems.has(index)) {
                jQuery('<i class="fa-solid fa-triangle-exclamation text-warning ms-2"/>').attr('title', Lang.t('see the problems')).appendTo(text);
            }

            jQuery('<span class="badge text-bg-secondary"/>').text(FormDesigner.typeLabel(field.type)).appendTo(item);

            item.on('click', (): void => {
                this.select(index);
            });

            if (this._readOnly) {
                return;
            }

            const tool = (icon: string, title: string, fn: () => void, disabled: boolean): void => {
                const b = jQuery('<button type="button" class="btn btn-sm btn-link p-0 px-1"/>')
                .attr('title', title)
                .prop('disabled', disabled)
                .toggleClass('text-white', index === this._selected)
                .append(jQuery('<i/>').addClass(icon))
                .appendTo(item);

                b.on('click', (e: JQuery.ClickEvent): void => {
                    e.stopPropagation();
                    fn();
                });
            };

            tool('fa-solid fa-arrow-up', Lang.t('Move up'), (): void => {
                this.moveField(index, -1);
            }, index === 0);

            tool('fa-solid fa-arrow-down', Lang.t('Move down'), (): void => {
                this.moveField(index, 1);
            }, index === this._fields.length - 1);

            tool(index === this._selected ? 'fa-solid fa-trash' : 'fa-solid fa-trash text-danger', Lang.t('Remove'), (): void => {
                this.removeField(index);
            }, false);
        });
    }

    /**
     * Problems
     * @protected
     */
    protected _renderProblems(): void {
        const problems = this.validate();

        this._problems.empty();

        if (problems.length === 0) {
            this._problems.hide();
            return;
        }

        const ul = jQuery('<ul class="mb-0 ps-3"/>').appendTo(this._problems);

        for (const p of problems) {
            jQuery('<li/>').text(`${p.key === '' ? `#${p.index + 1}` : p.key}: ${p.message}`).appendTo(ul);
        }

        this._problems.show();
    }

    /**
     * Preview
     * @protected
     */
    protected _renderPreview(): void {
        if (this._preview === null) {
            return;
        }

        // invalid patterns would throw in the renderer's checks only; render a copy
        try {
            this._preview.setFields(this.getFields());
        } catch (e) {
            console.error(e);
        }
    }

    /**
     * Property editor of the selected field
     * @protected
     */
    protected _renderEditor(): void {
        const box = this._editor.empty();
        const index = this._selected;
        const field = this._fields[index];

        if (field === undefined) {
            jQuery('<div class="text-body-secondary small"/>').text(this._fields.length === 0 ? Lang.t('Add a field to start.') : Lang.t('Select a field.')).appendTo(box);
            return;
        }

        const ro = this._readOnly;
        const props = PROPS[field.type] ?? [];
        const has = (p: string): boolean => props.includes(p);
        const record = field as unknown as Record<string, unknown>;
        const row = jQuery('<div class="row g-2"/>').appendTo(box);
        const col = (label: string, control: JQuery, size: string = 'col-md-6', help?: string): JQuery => {
            const c = jQuery('<div/>').addClass(size).appendTo(row);

            jQuery('<label class="form-label small mb-1"/>').text(label).appendTo(c);
            c.append(control);

            if (help !== undefined) {
                jQuery('<div class="form-text mt-0"/>').text(help).appendTo(c);
            }

            return c;
        };
        const text = (prop: string, placeholder: string = ''): JQuery => {
            const value = record[prop];
            const input = jQuery('<input type="text" class="form-control form-control-sm"/>')
            .attr('placeholder', placeholder)
            .val(value === undefined || value === null ? '' : `${value}`)
            .prop('readonly', ro)
            .attr('data-prop', prop);

            input.on('input', (): void => {
                this.setProp(index, prop, `${input.val()}`);
            });

            return input;
        };
        const number = (prop: string): JQuery => {
            const value = record[prop];
            const input = jQuery('<input type="number" class="form-control form-control-sm"/>')
            .val(typeof value === 'number' ? `${value}` : '')
            .prop('readonly', ro)
            .attr('data-prop', prop);

            input.on('input', (): void => {
                const raw = `${input.val()}`.trim();
                const n = Number(raw);

                this.setProp(index, prop, raw === '' || !Number.isFinite(n) ? undefined : n);
            });

            return input;
        };
        const check = (prop: string, label: string): JQuery => {
            const wrap = jQuery('<div class="form-check form-switch"/>');
            const input = jQuery('<input type="checkbox" class="form-check-input"/>')
            .prop('checked', record[prop] === true)
            .prop('disabled', ro)
            .attr('data-prop', prop)
            .appendTo(wrap);

            jQuery('<label class="form-check-label small"/>').text(label).appendTo(wrap);
            input.on('change', (): void => {
                this.setProp(index, prop, input.prop('checked') === true ? true : undefined);
            });

            return wrap;
        };

        // key, label, type
        col(Lang.t('Key'), text('key', 'comment'), 'col-md-4', Lang.t('a.b builds nested values'));
        col(Lang.t('Label'), text('label', Lang.t('Comment')), 'col-md-5');

        const type = jQuery('<select class="form-select form-select-sm"/>').prop('disabled', ro).attr('data-prop', 'type');

        for (const t of new Set([...this._types, field.type])) {
            jQuery('<option/>').val(t).text(FormDesigner.typeLabel(t)).appendTo(type);
        }

        type.val(field.type);
        type.on('change', (): void => {
            this.setProp(index, 'type', `${type.val()}`);
        });
        col(Lang.t('Type'), type, 'col-md-3');

        if (has('help')) {
            col(Lang.t('Help'), text('help'), 'col-12');
        }

        if (has('placeholder')) {
            col(Lang.t('Placeholder'), text('placeholder'));
        }

        // default by type
        if (has('default')) {
            if (field.type === 'boolean') {
                col(Lang.t('Default'), check('default', Lang.t('on')));
            } else if (field.type === 'number') {
                col(Lang.t('Default'), number('default'));
            } else if (field.type === 'info') {
                const area = jQuery('<textarea class="form-control form-control-sm" rows="3"/>')
                .val(typeof field.default === 'string' ? field.default : '')
                .prop('readonly', ro)
                .attr('data-prop', 'default');

                area.on('input', (): void => {
                    this.setProp(index, 'default', `${area.val()}`);
                });
                col(Lang.t('Text'), area, 'col-12');
            } else if (field.type === 'select') {
                const select = jQuery('<select class="form-select form-select-sm"/>').prop('disabled', ro).attr('data-prop', 'default');

                jQuery('<option/>').val('').text('—').appendTo(select);

                for (const option of field.options ?? []) {
                    jQuery('<option/>').val(option.value).text(option.label).appendTo(select);
                }

                select.val(typeof field.default === 'string' ? field.default : '');
                select.on('change', (): void => {
                    this.setProp(index, 'default', `${select.val()}`);
                });
                col(Lang.t('Default'), select);
            } else {
                col(Lang.t('Default'), text('default'));
            }
        }

        if (has('min')) {
            const what = RANGE[field.type] ?? 'value';

            col(Lang.t(`Min ${what}`), number('min'), 'col-md-3');
            col(Lang.t(`Max ${what}`), number('max'), 'col-md-3');
        } else if (has('max')) {
            col(Lang.t(`Max ${RANGE[field.type] ?? 'count'}`), number('max'), 'col-md-3');
        }

        if (has('pattern')) {
            col(Lang.t('Pattern'), text('pattern', '^[A-Z]{2}-\\d+$'), 'col-md-6', Lang.t('regular expression the text must match'));
        }

        if (has('accept')) {
            col(Lang.t('Accept'), text('accept', '.pdf,image/*'));
        }

        if (has('maxSize')) {
            col(Lang.t('Max size (bytes)'), number('maxSize'), 'col-md-3');
        }

        const flags = jQuery('<div class="d-flex gap-4 flex-wrap"/>');

        if (has('required')) {
            flags.append(check('required', Lang.t('Required')));
        }

        if (has('readOnly')) {
            flags.append(check('readOnly', Lang.t('Read only (shows the default)')));
        }

        if (flags.children().length > 0) {
            col('', flags, 'col-12');
        }

        if (has('options')) {
            this._optionsEditor(col(Lang.t('Options'), jQuery('<div/>'), 'col-12'), index, field);
        }

        if (has('visibleIf')) {
            this._conditionEditor(col(Lang.t('Visible if'), jQuery('<div/>'), 'col-12'), index, field);
        }
    }

    /**
     * Options of a select
     * @param {JQuery} target
     * @param {number} index
     * @param {FormFieldSpec} field
     * @protected
     */
    protected _optionsEditor(target: JQuery, index: number, field: FormFieldSpec): void {
        const ro = this._readOnly;
        const list = jQuery('<div class="d-flex flex-column gap-1 mb-1"/>').appendTo(target);
        const options: FormFieldSpecOption[] = (field.options ?? []).map((o: FormFieldSpecOption): FormFieldSpecOption => ({...o}));
        const save = (): void => {
            this.setProp(index, 'options', options.map((o: FormFieldSpecOption): FormFieldSpecOption => ({...o})));
        };

        options.forEach((option: FormFieldSpecOption, i: number): void => {
            const r = jQuery('<div class="d-flex gap-1" data-option/>').appendTo(list);
            const value = jQuery('<input type="text" class="form-control form-control-sm" />').attr('placeholder', Lang.t('value')).val(option.value).prop('readonly', ro).appendTo(r);
            const label = jQuery('<input type="text" class="form-control form-control-sm" />').attr('placeholder', Lang.t('label')).val(option.label).prop('readonly', ro).appendTo(r);

            value.on('input', (): void => {
                option.value = `${value.val()}`;
                save();
            });

            label.on('input', (): void => {
                option.label = `${label.val()}`;
                save();
            });

            if (!ro) {
                const remove = jQuery('<button type="button" class="btn btn-sm btn-link text-danger p-0 px-1" />').attr('title', Lang.t('Remove'))
                .append(jQuery('<i class="fa-solid fa-trash"/>'))
                .appendTo(r);

                remove.on('click', (): void => {
                    options.splice(i, 1);
                    this.setProp(index, 'options', options);
                    this._renderEditor();
                });
            }
        });

        if (!ro) {
            const add = jQuery('<button type="button" class="btn btn-sm btn-outline-secondary"/>')
            .append(jQuery('<i class="fa-solid fa-plus"/>'), ' ', jQuery('<span/>').text(Lang.t('Option')))
            .appendTo(target);

            add.on('click', (): void => {
                const n = options.length + 1;

                options.push({value: `option${n}`, label: Lang.t('Option %s', n)});
                this.setProp(index, 'options', options);
                this._renderEditor();
            });
        }
    }

    /**
     * visibleIf: an earlier field and the value it must have
     * @param {JQuery} target
     * @param {number} index
     * @param {FormFieldSpec} field
     * @protected
     */
    protected _conditionEditor(target: JQuery, index: number, field: FormFieldSpec): void {
        const ro = this._readOnly;
        const r = jQuery('<div class="d-flex gap-1"/>').appendTo(target);
        const key = jQuery('<select class="form-select form-select-sm" data-prop="visibleIf.key"/>').prop('disabled', ro).appendTo(r);
        const equals = jQuery('<input type="text" class="form-control form-control-sm" data-prop="visibleIf.equals"/>').attr('placeholder', Lang.t('value, e.g. true or yes'))
        .prop('readonly', ro)
        .appendTo(r);

        jQuery('<option/>').val('').text(Lang.t('always')).appendTo(key);

        for (const earlier of this._fields.slice(0, index)) {
            if (earlier.type !== 'info') {
                jQuery('<option/>').val(earlier.key).text(`${earlier.label} (${earlier.key})`).appendTo(key);
            }
        }

        if (field.visibleIf !== undefined) {
            if (key.find('option').filter((_i: number, o: HTMLElement): boolean => jQuery(o).val() === field.visibleIf?.key).length === 0) {
                jQuery('<option/>').val(field.visibleIf.key).text(field.visibleIf.key).appendTo(key);
            }

            key.val(field.visibleIf.key);
            equals.val(typeof field.visibleIf.equals === 'string' ? field.visibleIf.equals : JSON.stringify(field.visibleIf.equals));
        }

        equals.prop('disabled', field.visibleIf === undefined);

        const save = (): void => {
            const k = `${key.val()}`;

            equals.prop('disabled', k === '');
            this.setProp(index, 'visibleIf', k === '' ? undefined : {key: k, equals: FormDesigner.parseValue(`${equals.val()}`)});
        };

        key.on('change', save);
        equals.on('input', save);
    }

    /**
     * Text of a condition value: JSON (true, 3, "x", [..]) or else the text itself
     * @param {string} text
     * @returns {unknown}
     */
    public static parseValue(text: string): unknown {
        const trimmed = text.trim();

        if (trimmed === '') {
            return '';
        }

        try {
            return JSON.parse(trimmed) as unknown;
        } catch {
            return text;
        }
    }

}
