import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog.js';
import {ButtonClass} from '../Button/ButtonClass.js';
import {ButtonDefault} from '../Button/ButtonDefault.js';
import {FormGroup} from '../Form/FormGroup.js';
import {Select} from '../Form/Select.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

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
export class PlaceholderPickerDialog extends ModalDialog {

    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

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
    protected _onPick: PlaceholderPickerOnPickFn|null = null;

    /**
     * remove handler
     * @protected
     * @member {PlaceholderPickerOnRemoveFn|null}
     */
    protected _onRemove: PlaceholderPickerOnRemoveFn|null = null;

    /**
     * Constructor
     * @param {PlaceholderPickerDialogOptions} opt
     */
    public constructor(opt: PlaceholderPickerDialogOptions) {
        const options: PlaceholderPickerDialogOptions = opt;

        options.modalType = options.modalType ?? ModalDialogType.large;
        options.id = options.id ?? `placeholderPicker${++PlaceholderPickerDialog._counter}`;

        super(options);

        this._groups = options.groups;
        this._exampleLabel = options.exampleLabel ?? 'Example';
        this._insertLabel = options.insertLabel ?? 'Insert';
        this._updateLabel = options.updateLabel ?? 'Update';

        this.setTitle(options.title ?? 'Insert placeholder');
        this._header_title.prepend(jQuery('<i class="fas fa-tag me-2"/>'));

        const bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);

        const groupGroup = new FormGroup({label: options.groupLabel ?? 'Group'});
        groupGroup.appendTo(bodyCard);
        this._selectGroup = new Select({});
        this._selectGroup.appendTo(groupGroup);

        for (const g of this._groups) {
            this._selectGroup.addValue({key: g.key, value: g.label});
        }

        this._selectGroup.setChangeFn((): void => this._onGroupChanged());

        const phGroup = new FormGroup({label: options.keyLabel ?? 'Placeholder'});
        phGroup.appendTo(bodyCard);
        this._selectPlaceholder = new Select({});
        this._selectPlaceholder.appendTo(phGroup);
        this._selectPlaceholder.setChangeFn((): void => this._updatePreview());

        jQuery('<h5 class="mt-4 mb-2 text-primary"><i class="fas fa-eye me-2"/></h5>').append(UtilHtml.text(options.previewLabel ?? 'Preview')).appendTo(bodyCard);
        const previewBox = jQuery('<div class="p-2 bg-light rounded mb-2"/>').appendTo(bodyCard);
        this._previewToken = jQuery('<code class="d-block" style="font-size: 1rem;"/>').appendTo(previewBox);
        this._previewExample = jQuery('<div class="text-muted small mt-1"/>').appendTo(previewBox);

        this.addButtonClose(options.closeLabel ?? 'Close');

        this._btnRemove = new ButtonDefault({
            title: options.removeLabel ?? 'Remove',
            icon: 'fa-trash-alt',
            btnClass: ButtonClass.danger
        });
        this._btnRemove.appendTo(this.getFooter());
        this._btnRemove.setOnClickFn((): void => {
            if (this._onRemove) {
                this._onRemove();
            }

            this.hide();
        });
        this._btnRemove.hide();

        this._btnInsert = new ButtonDefault({
            title: this._insertLabel,
            icon: 'fa-plus',
            btnClass: ButtonClass.primary
        });
        this._btnInsert.appendTo(this.getFooter());
        this._btnInsert.setOnClickFn((): void => this._doPick());

        if (this._groups.length > 0) {
            this._selectGroup.setSelectedValue(this._groups[0].key);
            this._onGroupChanged();
        }
    }

    /**
     * Open in insert-mode (no pre-selection, no remove button).
     * @param {PlaceholderPickerOnPickFn} onPick
     */
    public showInsert(onPick: PlaceholderPickerOnPickFn): void {
        this._onPick = onPick;
        this._onRemove = null;
        this._btnRemove.hide();
        this._btnInsert.setValue(this._insertLabel, 'fa-plus');

        if (this._groups.length > 0) {
            this._selectGroup.setSelectedValue(this._groups[0].key);
            this._onGroupChanged();
        }

        this.show();
    }

    /**
     * Open in edit-mode: pre-select `currentKey`, show the remove button.
     * @param {string} currentKey
     * @param {PlaceholderPickerOnPickFn} onPick
     * @param {PlaceholderPickerOnRemoveFn} onRemove
     */
    public showEdit(currentKey: string, onPick: PlaceholderPickerOnPickFn, onRemove: PlaceholderPickerOnRemoveFn): void {
        this._onPick = onPick;
        this._onRemove = onRemove;
        this._btnRemove.show();
        this._btnInsert.setValue(this._updateLabel, 'fa-check');

        let foundGroup: PlaceholderGroup|null = null;

        for (const g of this._groups) {
            if (g.placeholders.some((p): boolean => p.key === currentKey)) {
                foundGroup = g;
                break;
            }
        }

        if (foundGroup) {
            this._selectGroup.setSelectedValue(foundGroup.key);
            this._onGroupChanged();
            this._selectPlaceholder.setSelectedValue(currentKey);
            this._updatePreview();
        } else if (this._groups.length > 0) {
            this._selectGroup.setSelectedValue(this._groups[0].key);
            this._onGroupChanged();
        }

        this.show();
    }

    /**
     * Rebuild the placeholder select for the current group.
     * @protected
     */
    protected _onGroupChanged(): void {
        const g = this._currentGroup();
        this._selectPlaceholder.clearValues();

        if (!g) {
            return;
        }

        for (const p of g.placeholders) {
            this._selectPlaceholder.addValue({key: p.key, value: p.label});
        }

        if (g.placeholders.length > 0) {
            this._selectPlaceholder.setSelectedValue(g.placeholders[0].key);
        }

        this._updatePreview();
    }

    /**
     * Refresh the token + example preview.
     * @protected
     */
    protected _updatePreview(): void {
        const entry = this._currentEntry();

        if (!entry) {
            this._previewToken.text('');
            this._previewExample.text('');
            return;
        }

        this._previewToken.text(`{${entry.key}}`);

        if (entry.example !== undefined && entry.example !== '') {
            this._previewExample.text(`${this._exampleLabel}: ${entry.example}`);
        } else {
            this._previewExample.text('');
        }
    }

    /**
     * Fire the pick handler for the current entry.
     * @protected
     */
    protected _doPick(): void {
        const g = this._currentGroup();
        const e = this._currentEntry();

        if (!g || !e || !this._onPick) {
            return;
        }

        this._onPick(e, g);
        this.hide();
    }

    /**
     * The currently selected group.
     * @protected
     * @returns {PlaceholderGroup|null}
     */
    protected _currentGroup(): PlaceholderGroup|null {
        const key = this._selectGroup.getSelectedValue();
        return this._groups.find((g): boolean => g.key === key) ?? null;
    }

    /**
     * The currently selected entry.
     * @protected
     * @returns {PlaceholderEntry|null}
     */
    protected _currentEntry(): PlaceholderEntry|null {
        const g = this._currentGroup();

        if (!g) {
            return null;
        }

        const key = this._selectPlaceholder.getSelectedValue();
        return g.placeholders.find((p): boolean => p.key === key) ?? null;
    }

}
