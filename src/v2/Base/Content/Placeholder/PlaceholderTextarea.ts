import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget.js';
import {ButtonClass} from '../Button/ButtonClass.js';
import {ButtonDefault} from '../Button/ButtonDefault.js';
import {Textarea} from '../Form/Textarea.js';
import {PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions} from './PlaceholderPickerDialog.js';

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
export class PlaceholderTextarea extends Widget implements IReadOnly {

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
    protected _counter: JQuery|null = null;

    /**
     * counter reference max
     * @protected
     * @member {number}
     */
    protected _counterMax: number = 160;

    /**
     * counter unit label
     * @protected
     * @member {string}
     */
    protected _counterLabel: string = 'characters';

    /**
     * Constructor
     * @param {PlaceholderTextareaOptions} opt
     */
    public constructor(opt: PlaceholderTextareaOptions) {
        const options: PlaceholderTextareaOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._picker = new PlaceholderPickerDialog({
            groups: options.groups,
            ...(options.pickerOptions ?? {})
        });

        this._counterMax = options.charCountMax ?? 160;
        this._counterLabel = options.charCountLabel ?? 'characters';

        const toolbar = jQuery('<div class="d-flex justify-content-end mb-1"/>').appendTo(this._element);
        const btn = new ButtonDefault({
            title: options.buttonLabel ?? '',
            icon: 'fa-tag',
            btnClass: ButtonClass.default
        });
        btn.appendTo(toolbar);
        btn.setOnClickFn((): void => this._openInsertPicker());

        this._textarea = new Textarea({
            placeholder: options.placeholder,
            rows: options.rows ?? 4,
            value: options.value,
            readOnly: options.readOnly
        });
        this._textarea.appendTo(this._element);

        if (options.charCount) {
            this._counter = jQuery<HTMLDivElement>('<div class="small mt-1"/>').appendTo(this._element);
            this._textarea.getElement().on('input keyup paste', (): void => this._updateCounter());
            this._updateCounter();
        }
    }

    /**
     * Set the value.
     * @param {string} value
     */
    public setValue(value: string): void {
        this._textarea.setValue(value);
        this._updateCounter();
    }

    /**
     * Return the value.
     * @returns {string}
     */
    public getValue(): string {
        return this._textarea.getValue();
    }

    /**
     * Set read-only.
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this._textarea.setReadOnly(readonly);
    }

    /**
     * Is read-only.
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._textarea.isReadOnly();
    }

    /**
     * The inner Textarea.
     * @returns {Textarea}
     */
    public getTextarea(): Textarea {
        return this._textarea;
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
     * Insert text at the textarea's caret.
     * @param {string} text
     * @protected
     */
    protected _insertAtCursor(text: string): void {
        const ta = this._textarea.getElement()[0] as HTMLTextAreaElement|undefined;

        if (!ta) {
            return;
        }

        const start = ta.selectionStart ?? ta.value.length;
        const end = ta.selectionEnd ?? ta.value.length;
        const before = ta.value.substring(0, start);
        const after = ta.value.substring(end);
        ta.value = before + text + after;
        const caret = start + text.length;
        ta.setSelectionRange(caret, caret);
        ta.focus();
        this._updateCounter();
    }

    /**
     * Refresh the character counter (grey ≤ max, warning ≤ 2×, danger above).
     * @protected
     */
    protected _updateCounter(): void {
        if (this._counter === null) {
            return;
        }

        const n = this._textarea.getValue().length;
        this._counter.text(`${n} / ${this._counterMax} ${this._counterLabel}`);
        this._counter.removeClass('text-muted text-warning text-danger');

        if (n <= this._counterMax) {
            this._counter.addClass('text-muted');
        } else if (n <= this._counterMax * 2) {
            this._counter.addClass('text-warning');
        } else {
            this._counter.addClass('text-danger');
        }
    }

}
