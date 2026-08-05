import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget.js';
import { Textarea } from '../Form/Textarea.js';
import { PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions } from './PlaceholderPickerDialog.js';
/**
 * PlaceholderTextarea options
 */
export type PlaceholderTextareaOptions = WidgetOptions & {
    /**
     * Placeholder catalog for the picker.
     * @member {PlaceholderGroup[]}
     */
    groups: PlaceholderGroup[];
    /**
     * Textarea placeholder text.
     * @member {string}
     */
    placeholder?: string;
    /**
     * Rows. Default: 4.
     * @member {number}
     */
    rows?: number;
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
     * Show a live character counter under the field. Default: false.
     * @member {boolean}
     */
    charCount?: boolean;
    /**
     * Character-count reference max (counter warns above it, danger above 2×).
     * Default: 160.
     * @member {number}
     */
    charCountMax?: number;
    /**
     * Counter unit label. Default: 'characters'.
     * @member {string}
     */
    charCountLabel?: string;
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
 * PlaceholderTextarea — a {@link Textarea} plus a "+ placeholder" button that
 * inserts a `{key}` token at the caret, with an optional character counter
 * (max/2× thresholds). Owns its own {@link PlaceholderPickerDialog}. Generalized
 * from kavula's PlaceholderTextarea (its SMS counter → a generic char counter).
 */
export declare class PlaceholderTextarea extends Widget implements IReadOnly {
    /**
     * inner textarea
     * @protected
     * @member {Textarea}
     */
    protected _textarea: Textarea;
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    protected _picker: PlaceholderPickerDialog;
    /**
     * character counter element
     * @protected
     * @member {JQuery|null}
     */
    protected _counter: JQuery | null;
    /**
     * counter reference max
     * @protected
     * @member {number}
     */
    protected _counterMax: number;
    /**
     * counter unit label
     * @protected
     * @member {string}
     */
    protected _counterLabel: string;
    /**
     * Constructor
     * @param {PlaceholderTextareaOptions} opt
     */
    constructor(opt: PlaceholderTextareaOptions);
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
     * The inner Textarea.
     * @returns {Textarea}
     */
    getTextarea(): Textarea;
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
     * Insert text at the textarea's caret.
     * @param {string} text
     * @protected
     */
    protected _insertAtCursor(text: string): void;
    /**
     * Refresh the character counter (grey ≤ max, warning ≤ 2×, danger above).
     * @protected
     */
    protected _updateCounter(): void;
}
