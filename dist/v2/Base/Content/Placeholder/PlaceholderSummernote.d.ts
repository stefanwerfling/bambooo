import { Summernote, SummernoteOptions } from '../Form/Summernote.js';
import { PlaceholderEntry, PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions } from './PlaceholderPickerDialog.js';
/**
 * PlaceholderSummernote options
 */
export type PlaceholderSummernoteOptions = SummernoteOptions & {
    /**
     * Placeholder catalog for the picker.
     * @member {PlaceholderGroup[]}
     */
    groups: PlaceholderGroup[];
    /**
     * Toolbar button tooltip. Default: 'Insert placeholder'.
     * @member {string}
     */
    buttonTitle?: string;
    /**
     * Extra picker options (labels/title). `groups` is supplied automatically.
     * @member {Omit<PlaceholderPickerDialogOptions, 'groups'>}
     */
    pickerOptions?: Omit<PlaceholderPickerDialogOptions, 'groups'>;
};
/**
 * PlaceholderSummernote — a placeholder-aware {@link Summernote}. Renders `{key}`
 * tokens as clickable chips inside the editor while the wire format stays plain
 * `{key}`; a toolbar button opens a {@link PlaceholderPickerDialog} (insert), and
 * clicking a chip re-opens it (edit/remove). Generalized from kavula's
 * PlaceholderSummernote. Requires the global summernote plugin.
 */
export declare class PlaceholderSummernote extends Summernote {
    /**
     * placeholder catalog
     * @protected
     * @member {PlaceholderGroup[]}
     */
    protected _groups: PlaceholderGroup[];
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    protected _picker: PlaceholderPickerDialog;
    /**
     * key → chip label lookup
     * @protected
     * @member {Map<string, string>}
     */
    protected _keyToLabel: Map<string, string>;
    /**
     * toolbar button tooltip
     * @protected
     * @member {string}
     */
    protected _buttonTitle: string;
    /**
     * true once our own fields are set (guards the base ctor's early create()).
     * @protected
     * @member {boolean}
     */
    protected _catalogReady: boolean;
    /**
     * Constructor
     * @param {PlaceholderSummernoteOptions} opt
     */
    constructor(opt: PlaceholderSummernoteOptions);
    /**
     * Initialize summernote with the custom toolbar/button + chip handler. The
     * base ctor calls this before our fields exist, so bail until ready.
     * @param {boolean} focus
     * @protected
     */
    protected create(focus: boolean): void;
    /**
     * Wire-value → editor: convert `{known_key}` occurrences to chip spans.
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Editor → wire-value: convert chip spans back to plain `{key}` tokens.
     * @returns {string}
     */
    getValue(): string;
    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    getPicker(): PlaceholderPickerDialog;
    /**
     * Build the custom summernote toolbar button.
     * @param {unknown} _context
     * @protected
     * @returns {unknown}
     */
    protected _buildPlaceholderButton(_context: unknown): any;
    /**
     * Insert a chip at the caret via summernote `pasteHTML`.
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    protected _insertChip(entry: PlaceholderEntry, group: PlaceholderGroup): void;
    /**
     * Swap a chip's key + label (edit mode).
     * @param {HTMLElement} chip
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    protected _replaceChip(chip: HTMLElement, entry: PlaceholderEntry, group: PlaceholderGroup): void;
    /**
     * Open the picker in insert-mode.
     * @protected
     */
    protected _openInsertPicker(): void;
    /**
     * Open the picker in edit-mode for a chip.
     * @param {HTMLElement} chip
     * @protected
     */
    protected _openEditPicker(chip: HTMLElement): void;
    /**
     * Delegate chip clicks (inside summernote's `.note-editable`) to the editor.
     * @protected
     */
    protected _attachChipClickHandler(): void;
    /**
     * Convert `{known_key}` occurrences to chip spans (unknown keys stay literal).
     * @param {string} html
     * @protected
     * @returns {string}
     */
    protected _tokensToChips(html: string): string;
    /**
     * Render a chip span for a key/label.
     * @param {string} key
     * @param {string} label
     * @protected
     * @returns {string}
     */
    protected static _renderChipHtml(key: string, label: string): string;
    /**
     * Convert chip spans back to plain `{key}` tokens.
     * @param {string} html
     * @protected
     * @returns {string}
     */
    protected static _chipsToTokens(html: string): string;
    /**
     * Escape HTML-special characters.
     * @param {string} s
     * @protected
     * @returns {string}
     */
    protected static _escapeHtml(s: string): string;
}
