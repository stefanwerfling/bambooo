import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget.js';
import {ButtonClass} from '../Button/ButtonClass.js';
import {ButtonDefault} from '../Button/ButtonDefault.js';
import {Input} from '../Form/Input.js';
import {PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions} from './PlaceholderPickerDialog.js';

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
export class PlaceholderInput extends Widget implements IReadOnly {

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
    public constructor(opt: PlaceholderInputOptions) {
        const options: PlaceholderInputOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._picker = new PlaceholderPickerDialog({
            groups: options.groups,
            ...(options.pickerOptions ?? {})
        });

        const row = jQuery('<div class="d-flex align-items-end"/>').appendTo(this._element);
        const inputCol = jQuery('<div class="flex-grow-1"/>').appendTo(row);

        this._input = new Input({
            placeholder: options.placeholder,
            value: options.value,
            readOnly: options.readOnly
        });
        this._input.appendTo(inputCol);

        const btnCol = jQuery('<div class="ms-2"/>').appendTo(row);
        const btn = new ButtonDefault({
            title: options.buttonLabel ?? '',
            icon: 'fa-tag',
            btnClass: ButtonClass.default
        });
        btn.appendTo(btnCol);
        btn.setOnClickFn((): void => this._openInsertPicker());
    }

    /**
     * Set the value.
     * @param {string} value
     */
    public setValue(value: string): void {
        this._input.setValue(value);
    }

    /**
     * Return the value.
     * @returns {string}
     */
    public getValue(): string {
        return this._input.getValue();
    }

    /**
     * Set read-only.
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this._input.setReadOnly(readonly);
    }

    /**
     * Is read-only.
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._input.isReadOnly();
    }

    /**
     * The inner Input.
     * @returns {Input}
     */
    public getInput(): Input {
        return this._input;
    }

    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    public getPicker(): PlaceholderPickerDialog {
        return this._picker;
    }

    /**
     * Open the picker in insert-mode.
     * @protected
     */
    protected _openInsertPicker(): void {
        this._picker.showInsert((entry): void => {
            this._insertAtCursor(`{${entry.key}}`);
        });
    }

    /**
     * Insert text at the input's caret (or append when unfocused).
     * @param {string} text
     * @protected
     */
    protected _insertAtCursor(text: string): void {
        const el = this._input.getElement()[0] as HTMLInputElement|undefined;

        if (!el) {
            return;
        }

        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        const before = el.value.substring(0, start);
        const after = el.value.substring(end);
        el.value = before + text + after;
        const caret = start + text.length;
        el.setSelectionRange(caret, caret);
        el.focus();
    }

}
