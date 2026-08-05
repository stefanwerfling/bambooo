import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog.js';
import { ButtonDefault } from '../Button/ButtonDefault.js';
import { Select } from '../Form/Select.js';
/**
 * A single placeholder entry: its `{key}` token, a human label and an example.
 */
export type PlaceholderEntry = {
    key: string;
    label: string;
    example?: string;
};
/**
 * A named group of placeholder entries.
 */
export type PlaceholderGroup = {
    key: string;
    label: string;
    placeholders: PlaceholderEntry[];
};
/**
 * Fired when the user picks a placeholder. The caller inserts the `{key}` token
 * (or a chip) at its cursor.
 */
export type PlaceholderPickerOnPickFn = (entry: PlaceholderEntry, group: PlaceholderGroup) => void;
/**
 * Fired when the user clicks "Remove" while editing an existing placeholder.
 */
export type PlaceholderPickerOnRemoveFn = () => void;
/**
 * PlaceholderPickerDialog options
 */
export type PlaceholderPickerDialogOptions = ModalDialogOptions & {
    /**
     * The placeholder catalog (group → entries).
     * @member {PlaceholderGroup[]}
     */
    groups: PlaceholderGroup[];
    /**
     * Group-select label. Default: 'Group'.
     * @member {string}
     */
    groupLabel?: string;
    /**
     * Placeholder-select label. Default: 'Placeholder'.
     * @member {string}
     */
    keyLabel?: string;
    /**
     * Preview heading. Default: 'Preview'.
     * @member {string}
     */
    previewLabel?: string;
    /**
     * Example prefix. Default: 'Example'.
     * @member {string}
     */
    exampleLabel?: string;
    /**
     * Insert button label. Default: 'Insert'.
     * @member {string}
     */
    insertLabel?: string;
    /**
     * Update button label (edit mode). Default: 'Update'.
     * @member {string}
     */
    updateLabel?: string;
    /**
     * Remove button label (edit mode). Default: 'Remove'.
     * @member {string}
     */
    removeLabel?: string;
    /**
     * Close button label. Default: 'Close'.
     * @member {string}
     */
    closeLabel?: string;
};
/**
 * PlaceholderPickerDialog — a group → placeholder picker with a live `{key}`
 * preview + example, used by the placeholder-aware editors. Generalized from
 * kavula's PlaceholderPickerDialog (domain schema → generic
 * {@link PlaceholderGroup}).
 */
export declare class PlaceholderPickerDialog extends ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
    /**
     * placeholder catalog
     * @protected
     * @member {PlaceholderGroup[]}
     */
    protected _groups: PlaceholderGroup[];
    /**
     * example prefix
     * @protected
     * @member {string}
     */
    protected _exampleLabel: string;
    /**
     * insert-mode button label
     * @protected
     * @member {string}
     */
    protected _insertLabel: string;
    /**
     * update-mode button label
     * @protected
     * @member {string}
     */
    protected _updateLabel: string;
    /**
     * group select
     * @protected
     * @member {Select}
     */
    protected _selectGroup: Select;
    /**
     * placeholder select
     * @protected
     * @member {Select}
     */
    protected _selectPlaceholder: Select;
    /**
     * preview token
     * @protected
     * @member {JQuery}
     */
    protected _previewToken: JQuery;
    /**
     * preview example
     * @protected
     * @member {JQuery}
     */
    protected _previewExample: JQuery;
    /**
     * insert button
     * @protected
     * @member {ButtonDefault}
     */
    protected _btnInsert: ButtonDefault;
    /**
     * remove button
     * @protected
     * @member {ButtonDefault}
     */
    protected _btnRemove: ButtonDefault;
    /**
     * pick handler
     * @protected
     * @member {PlaceholderPickerOnPickFn|null}
     */
    protected _onPick: PlaceholderPickerOnPickFn | null;
    /**
     * remove handler
     * @protected
     * @member {PlaceholderPickerOnRemoveFn|null}
     */
    protected _onRemove: PlaceholderPickerOnRemoveFn | null;
    /**
     * Constructor
     * @param {PlaceholderPickerDialogOptions} opt
     */
    constructor(opt: PlaceholderPickerDialogOptions);
    /**
     * Open in insert-mode (no pre-selection, no remove button).
     * @param {PlaceholderPickerOnPickFn} onPick
     */
    showInsert(onPick: PlaceholderPickerOnPickFn): void;
    /**
     * Open in edit-mode: pre-select `currentKey`, show the remove button.
     * @param {string} currentKey
     * @param {PlaceholderPickerOnPickFn} onPick
     * @param {PlaceholderPickerOnRemoveFn} onRemove
     */
    showEdit(currentKey: string, onPick: PlaceholderPickerOnPickFn, onRemove: PlaceholderPickerOnRemoveFn): void;
    /**
     * Rebuild the placeholder select for the current group.
     * @protected
     */
    protected _onGroupChanged(): void;
    /**
     * Refresh the token + example preview.
     * @protected
     */
    protected _updatePreview(): void;
    /**
     * Fire the pick handler for the current entry.
     * @protected
     */
    protected _doPick(): void;
    /**
     * The currently selected group.
     * @protected
     * @returns {PlaceholderGroup|null}
     */
    protected _currentGroup(): PlaceholderGroup | null;
    /**
     * The currently selected entry.
     * @protected
     * @returns {PlaceholderEntry|null}
     */
    protected _currentEntry(): PlaceholderEntry | null;
}
