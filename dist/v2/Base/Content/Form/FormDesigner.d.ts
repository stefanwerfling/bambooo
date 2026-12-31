import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
import { FormFieldSpec, FormFieldSpecType, FormRenderer } from './FormRenderer';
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
    types?: (FormFieldSpecType | `${FormFieldSpecType}`)[];
    /**
     * Show the live preview, default true
     */
    preview?: boolean;
};
/**
 * FormDesigner - edits a field spec (`FormFieldSpec[]`, the input of FormRenderer): field list (add, select, move,
 * remove), the properties of the selected field (by type: options, range, pattern, default, condition, …) and a
 * live preview. Properties it does not know stay in the spec.
 */
export declare class FormDesigner extends Widget implements IReadOnly {
    /**
     * fields
     * @protected
     * @member {FormFieldSpec[]}
     */
    protected _fields: FormFieldSpec[];
    /**
     * selected index (-1: none)
     * @protected
     * @member {number}
     */
    protected _selected: number;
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
    protected _readOnly: boolean;
    /**
     * change callback
     * @protected
     * @member {FormDesignerChangeFn|null}
     */
    protected _onChange: FormDesignerChangeFn | null;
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
    protected _preview: FormRenderer | null;
    /**
     * Constructor
     * @param {FormDesignerOptions} opt
     */
    constructor(opt?: FormDesignerOptions);
    /**
     * Display name of a field type: the translation of "type:<type>" when the language has one, else the type
     * @param {string} type
     * @returns {string}
     */
    static typeLabel(type: string): string;
    /**
     * Problems of a field list (empty: fine)
     * @param {FormFieldSpec[]} fields
     * @returns {FormDesignerProblem[]}
     */
    static check(fields: FormFieldSpec[]): FormDesignerProblem[];
    /**
     * Set the fields (copies, selects the first)
     * @param {FormFieldSpec[]} fields
     */
    setFields(fields: FormFieldSpec[]): void;
    /**
     * Current fields (copies)
     * @returns {FormFieldSpec[]}
     */
    getFields(): FormFieldSpec[];
    /**
     * Problems of the current fields
     * @returns {FormDesignerProblem[]}
     */
    validate(): FormDesignerProblem[];
    /**
     * Select a field
     * @param {number} index
     */
    select(index: number): void;
    /**
     * Selected index (-1: none)
     * @returns {number}
     */
    getSelected(): number;
    /**
     * Add a field of a type (selected afterwards)
     * @param {string} type
     * @returns {FormFieldSpec}
     */
    addField(type: FormFieldSpecType | `${FormFieldSpecType}`): FormFieldSpec;
    /**
     * Remove a field
     * @param {number} index
     */
    removeField(index: number): void;
    /**
     * Move a field
     * @param {number} index
     * @param {number} delta -1 up, 1 down
     */
    moveField(index: number, delta: number): void;
    /**
     * Change a property of a field (undefined / '' removes it); type changes drop properties the new type has not
     * @param {number} index
     * @param {string} prop
     * @param {unknown} value
     */
    setProp(index: number, prop: string, value: unknown): void;
    /**
     * Preview renderer (null without preview)
     * @returns {FormRenderer|null}
     */
    getPreview(): FormRenderer | null;
    /**
     * Set change callback
     * @param {FormDesignerChangeFn|null} onChange
     */
    setChangeFn(onChange: FormDesignerChangeFn | null): void;
    /**
     * Set read-only
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * Is read-only
     * @returns {boolean}
     */
    isReadOnly(): boolean;
    /**
     * Copy of a field
     * @param {FormFieldSpec} field
     * @returns {FormFieldSpec}
     * @protected
     */
    protected static _clone(field: FormFieldSpec): FormFieldSpec;
    /**
     * Drop properties the type of a field has not
     * @param {FormFieldSpec} field
     * @protected
     */
    protected static _fitType(field: FormFieldSpec): void;
    /**
     * After a change
     * @param {boolean} full render the editor again
     * @protected
     */
    protected _changed(full: boolean): void;
    /**
     * Render everything
     * @protected
     */
    protected _renderAll(): void;
    /**
     * Add bar: type select + button
     * @protected
     */
    protected _buildAddBar(): void;
    /**
     * Field list
     * @protected
     */
    protected _renderList(): void;
    /**
     * Problems
     * @protected
     */
    protected _renderProblems(): void;
    /**
     * Preview
     * @protected
     */
    protected _renderPreview(): void;
    /**
     * Property editor of the selected field
     * @protected
     */
    protected _renderEditor(): void;
    /**
     * Options of a select
     * @param {JQuery} target
     * @param {number} index
     * @param {FormFieldSpec} field
     * @protected
     */
    protected _optionsEditor(target: JQuery, index: number, field: FormFieldSpec): void;
    /**
     * visibleIf: an earlier field and the value it must have
     * @param {JQuery} target
     * @param {number} index
     * @param {FormFieldSpec} field
     * @protected
     */
    protected _conditionEditor(target: JQuery, index: number, field: FormFieldSpec): void;
    /**
     * Text of a condition value: JSON (true, 3, "x", [..]) or else the text itself
     * @param {string} text
     * @returns {unknown}
     */
    static parseValue(text: string): unknown;
}
