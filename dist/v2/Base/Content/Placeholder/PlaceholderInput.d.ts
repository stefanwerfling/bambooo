import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget.js';
import { Input } from '../Form/Input.js';
import { PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions } from './PlaceholderPickerDialog.js';
/**
 * PlaceholderInput options
 */
export type PlaceholderInputOptions = WidgetOptions & {
    /**
     * Placeholder catalog for the picker.
     * @member {PlaceholderGroup[]}
     */
    groups: PlaceholderGroup[];
    /**
     * Input placeholder text.
     * @member {string}
     */
    placeholder?: string;
    /**
     * Initial value.
     * @member {string}
     */
    value?: string;
    /**
     * Read-only state.
     * @member {boolean}
     */
    readOnly?: boolean;
    /**
     * Picker button label. Default: '' (icon only).
     * @member {string}
     */
    buttonLabel?: string;
    /**
     * Extra picker options (labels/title). `groups` is supplied automatically.
     * @member {Omit<PlaceholderPickerDialogOptions, 'groups'>}
     */
    pickerOptions?: Omit<PlaceholderPickerDialogOptions, 'groups'>;
};
/**
 * PlaceholderInput — a single-line {@link Input} plus a "+ placeholder" button
 * that inserts a `{key}` token at the caret. Owns its own
 * {@link PlaceholderPickerDialog}. Generalized from kavula's PlaceholderInput.
 */
export declare class PlaceholderInput extends Widget implements IReadOnly {
    /**
     * inner input
     * @protected
     * @member {Input}
     */
    protected _input: Input;
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    protected _picker: PlaceholderPickerDialog;
    /**
     * Constructor
     * @param {PlaceholderInputOptions} opt
     */
    constructor(opt: PlaceholderInputOptions);
    /**
     * Set the value.
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Return the value.
     * @returns {string}
     */
    getValue(): string;
    /**
     * Set read-only.
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * Is read-only.
     * @returns {boolean}
     */
    isReadOnly(): boolean;
    /**
     * The inner Input.
     * @returns {Input}
     */
    getInput(): Input;
    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    getPicker(): PlaceholderPickerDialog;
    /**
     * Open the picker in insert-mode.
     * @protected
     */
    protected _openInsertPicker(): void;
    /**
     * Insert text at the input's caret (or append when unfocused).
     * @param {string} text
     * @protected
     */
    protected _insertAtCursor(text: string): void;
}
