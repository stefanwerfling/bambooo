"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceholderInput = void 0;
const Widget_js_1 = require("../../Widget.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ButtonDefault_js_1 = require("../Button/ButtonDefault.js");
const Input_js_1 = require("../Form/Input.js");
const PlaceholderPickerDialog_js_1 = require("./PlaceholderPickerDialog.js");
/**
 * PlaceholderInput — a single-line {@link Input} plus a "+ placeholder" button
 * that inserts a `{key}` token at the caret. Owns its own
 * {@link PlaceholderPickerDialog}. Generalized from kavula's PlaceholderInput.
 */
class PlaceholderInput extends Widget_js_1.Widget {
    /**
     * inner input
     * @protected
     * @member {Input}
     */
    _input;
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    _picker;
    /**
     * Constructor
     * @param {PlaceholderInputOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<div/>');
        super(options);
        this._picker = new PlaceholderPickerDialog_js_1.PlaceholderPickerDialog({
            groups: options.groups,
            ...(options.pickerOptions ?? {})
        });
        const row = jQuery('<div class="d-flex align-items-end"/>').appendTo(this._element);
        const inputCol = jQuery('<div class="flex-grow-1"/>').appendTo(row);
        this._input = new Input_js_1.Input({
            placeholder: options.placeholder,
            value: options.value,
            readOnly: options.readOnly
        });
        this._input.appendTo(inputCol);
        const btnCol = jQuery('<div class="ms-2"/>').appendTo(row);
        const btn = new ButtonDefault_js_1.ButtonDefault({
            title: options.buttonLabel ?? '',
            icon: 'fa-tag',
            btnClass: ButtonClass_js_1.ButtonClass.default
        });
        btn.appendTo(btnCol);
        btn.setOnClickFn(() => this._openInsertPicker());
    }
    /**
     * Set the value.
     * @param {string} value
     */
    setValue(value) {
        this._input.setValue(value);
    }
    /**
     * Return the value.
     * @returns {string}
     */
    getValue() {
        return this._input.getValue();
    }
    /**
     * Set read-only.
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this._input.setReadOnly(readonly);
    }
    /**
     * Is read-only.
     * @returns {boolean}
     */
    isReadOnly() {
        return this._input.isReadOnly();
    }
    /**
     * The inner Input.
     * @returns {Input}
     */
    getInput() {
        return this._input;
    }
    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    getPicker() {
        return this._picker;
    }
    /**
     * Open the picker in insert-mode.
     * @protected
     */
    _openInsertPicker() {
        this._picker.showInsert((entry) => {
            this._insertAtCursor(`{${entry.key}}`);
        });
    }
    /**
     * Insert text at the input's caret (or append when unfocused).
     * @param {string} text
     * @protected
     */
    _insertAtCursor(text) {
        const el = this._input.getElement()[0];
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
exports.PlaceholderInput = PlaceholderInput;
