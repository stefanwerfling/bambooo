"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceholderPickerDialog = void 0;
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ButtonDefault_js_1 = require("../Button/ButtonDefault.js");
const FormGroup_js_1 = require("../Form/FormGroup.js");
const Select_js_1 = require("../Form/Select.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * PlaceholderPickerDialog — a group → placeholder picker with a live `{key}`
 * preview + example, used by the placeholder-aware editors. Generalized from
 * kavula's PlaceholderPickerDialog (domain schema → generic
 * {@link PlaceholderGroup}).
 */
class PlaceholderPickerDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * placeholder catalog
     * @protected
     * @member {PlaceholderGroup[]}
     */
    _groups;
    /**
     * example prefix
     * @protected
     * @member {string}
     */
    _exampleLabel;
    /**
     * insert-mode button label
     * @protected
     * @member {string}
     */
    _insertLabel;
    /**
     * update-mode button label
     * @protected
     * @member {string}
     */
    _updateLabel;
    /**
     * group select
     * @protected
     * @member {Select}
     */
    _selectGroup;
    /**
     * placeholder select
     * @protected
     * @member {Select}
     */
    _selectPlaceholder;
    /**
     * preview token
     * @protected
     * @member {JQuery}
     */
    _previewToken;
    /**
     * preview example
     * @protected
     * @member {JQuery}
     */
    _previewExample;
    /**
     * insert button
     * @protected
     * @member {ButtonDefault}
     */
    _btnInsert;
    /**
     * remove button
     * @protected
     * @member {ButtonDefault}
     */
    _btnRemove;
    /**
     * pick handler
     * @protected
     * @member {PlaceholderPickerOnPickFn|null}
     */
    _onPick = null;
    /**
     * remove handler
     * @protected
     * @member {PlaceholderPickerOnRemoveFn|null}
     */
    _onRemove = null;
    /**
     * Constructor
     * @param {PlaceholderPickerDialogOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `placeholderPicker${++PlaceholderPickerDialog._counter}`;
        super(options);
        this._groups = options.groups;
        this._exampleLabel = options.exampleLabel ?? 'Example';
        this._insertLabel = options.insertLabel ?? 'Insert';
        this._updateLabel = options.updateLabel ?? 'Update';
        this.setTitle(options.title ?? 'Insert placeholder');
        this._header_title.prepend(jQuery('<i class="fas fa-tag me-2"/>'));
        const bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        const groupGroup = new FormGroup_js_1.FormGroup({ label: options.groupLabel ?? 'Group' });
        groupGroup.appendTo(bodyCard);
        this._selectGroup = new Select_js_1.Select({});
        this._selectGroup.appendTo(groupGroup);
        for (const g of this._groups) {
            this._selectGroup.addValue({ key: g.key, value: g.label });
        }
        this._selectGroup.setChangeFn(() => this._onGroupChanged());
        const phGroup = new FormGroup_js_1.FormGroup({ label: options.keyLabel ?? 'Placeholder' });
        phGroup.appendTo(bodyCard);
        this._selectPlaceholder = new Select_js_1.Select({});
        this._selectPlaceholder.appendTo(phGroup);
        this._selectPlaceholder.setChangeFn(() => this._updatePreview());
        jQuery('<h5 class="mt-4 mb-2 text-primary"><i class="fas fa-eye me-2"/></h5>').append(UtilHtml_js_1.UtilHtml.text(options.previewLabel ?? 'Preview')).appendTo(bodyCard);
        const previewBox = jQuery('<div class="p-2 bg-light rounded mb-2"/>').appendTo(bodyCard);
        this._previewToken = jQuery('<code class="d-block" style="font-size: 1rem;"/>').appendTo(previewBox);
        this._previewExample = jQuery('<div class="text-muted small mt-1"/>').appendTo(previewBox);
        this.addButtonClose(options.closeLabel ?? 'Close');
        this._btnRemove = new ButtonDefault_js_1.ButtonDefault({
            title: options.removeLabel ?? 'Remove',
            icon: 'fa-trash-alt',
            btnClass: ButtonClass_js_1.ButtonClass.danger
        });
        this._btnRemove.appendTo(this.getFooter());
        this._btnRemove.setOnClickFn(() => {
            if (this._onRemove) {
                this._onRemove();
            }
            this.hide();
        });
        this._btnRemove.hide();
        this._btnInsert = new ButtonDefault_js_1.ButtonDefault({
            title: this._insertLabel,
            icon: 'fa-plus',
            btnClass: ButtonClass_js_1.ButtonClass.primary
        });
        this._btnInsert.appendTo(this.getFooter());
        this._btnInsert.setOnClickFn(() => this._doPick());
        if (this._groups.length > 0) {
            this._selectGroup.setSelectedValue(this._groups[0].key);
            this._onGroupChanged();
        }
    }
    /**
     * Open in insert-mode (no pre-selection, no remove button).
     * @param {PlaceholderPickerOnPickFn} onPick
     */
    showInsert(onPick) {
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
    showEdit(currentKey, onPick, onRemove) {
        this._onPick = onPick;
        this._onRemove = onRemove;
        this._btnRemove.show();
        this._btnInsert.setValue(this._updateLabel, 'fa-check');
        let foundGroup = null;
        for (const g of this._groups) {
            if (g.placeholders.some((p) => p.key === currentKey)) {
                foundGroup = g;
                break;
            }
        }
        if (foundGroup) {
            this._selectGroup.setSelectedValue(foundGroup.key);
            this._onGroupChanged();
            this._selectPlaceholder.setSelectedValue(currentKey);
            this._updatePreview();
        }
        else if (this._groups.length > 0) {
            this._selectGroup.setSelectedValue(this._groups[0].key);
            this._onGroupChanged();
        }
        this.show();
    }
    /**
     * Rebuild the placeholder select for the current group.
     * @protected
     */
    _onGroupChanged() {
        const g = this._currentGroup();
        this._selectPlaceholder.clearValues();
        if (!g) {
            return;
        }
        for (const p of g.placeholders) {
            this._selectPlaceholder.addValue({ key: p.key, value: p.label });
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
    _updatePreview() {
        const entry = this._currentEntry();
        if (!entry) {
            this._previewToken.text('');
            this._previewExample.text('');
            return;
        }
        this._previewToken.text(`{${entry.key}}`);
        if (entry.example !== undefined && entry.example !== '') {
            this._previewExample.text(`${this._exampleLabel}: ${entry.example}`);
        }
        else {
            this._previewExample.text('');
        }
    }
    /**
     * Fire the pick handler for the current entry.
     * @protected
     */
    _doPick() {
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
    _currentGroup() {
        const key = this._selectGroup.getSelectedValue();
        return this._groups.find((g) => g.key === key) ?? null;
    }
    /**
     * The currently selected entry.
     * @protected
     * @returns {PlaceholderEntry|null}
     */
    _currentEntry() {
        const g = this._currentGroup();
        if (!g) {
            return null;
        }
        const key = this._selectPlaceholder.getSelectedValue();
        return g.placeholders.find((p) => p.key === key) ?? null;
    }
}
exports.PlaceholderPickerDialog = PlaceholderPickerDialog;
