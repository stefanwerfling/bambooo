"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceholderTextarea = void 0;
const Widget_js_1 = require("../../Widget.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ButtonDefault_js_1 = require("../Button/ButtonDefault.js");
const Textarea_js_1 = require("../Form/Textarea.js");
const PlaceholderPickerDialog_js_1 = require("./PlaceholderPickerDialog.js");
/**
 * PlaceholderTextarea — a {@link Textarea} plus a "+ placeholder" button that
 * inserts a `{key}` token at the caret, with an optional character counter
 * (max/2× thresholds). Owns its own {@link PlaceholderPickerDialog}. Generalized
 * from kavula's PlaceholderTextarea (its SMS counter → a generic char counter).
 */
class PlaceholderTextarea extends Widget_js_1.Widget {
    /**
     * inner textarea
     * @protected
     * @member {Textarea}
     */
    _textarea;
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    _picker;
    /**
     * character counter element
     * @protected
     * @member {JQuery|null}
     */
    _counter = null;
    /**
     * counter reference max
     * @protected
     * @member {number}
     */
    _counterMax = 160;
    /**
     * counter unit label
     * @protected
     * @member {string}
     */
    _counterLabel = 'characters';
    /**
     * Constructor
     * @param {PlaceholderTextareaOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<div/>');
        super(options);
        this._picker = new PlaceholderPickerDialog_js_1.PlaceholderPickerDialog({
            groups: options.groups,
            ...(options.pickerOptions ?? {})
        });
        this._counterMax = options.charCountMax ?? 160;
        this._counterLabel = options.charCountLabel ?? 'characters';
        const toolbar = jQuery('<div class="d-flex justify-content-end mb-1"/>').appendTo(this._element);
        const btn = new ButtonDefault_js_1.ButtonDefault({
            title: options.buttonLabel ?? '',
            icon: 'fa-tag',
            btnClass: ButtonClass_js_1.ButtonClass.default
        });
        btn.appendTo(toolbar);
        btn.setOnClickFn(() => this._openInsertPicker());
        this._textarea = new Textarea_js_1.Textarea({
            placeholder: options.placeholder,
            rows: options.rows ?? 4,
            value: options.value,
            readOnly: options.readOnly
        });
        this._textarea.appendTo(this._element);
        if (options.charCount) {
            this._counter = jQuery('<div class="small mt-1"/>').appendTo(this._element);
            this._textarea.getElement().on('input keyup paste', () => this._updateCounter());
            this._updateCounter();
        }
    }
    /**
     * Set the value.
     * @param {string} value
     */
    setValue(value) {
        this._textarea.setValue(value);
        this._updateCounter();
    }
    /**
     * Return the value.
     * @returns {string}
     */
    getValue() {
        return this._textarea.getValue();
    }
    /**
     * Set read-only.
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this._textarea.setReadOnly(readonly);
    }
    /**
     * Is read-only.
     * @returns {boolean}
     */
    isReadOnly() {
        return this._textarea.isReadOnly();
    }
    /**
     * The inner Textarea.
     * @returns {Textarea}
     */
    getTextarea() {
        return this._textarea;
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
     * Insert text at the textarea's caret.
     * @param {string} text
     * @protected
     */
    _insertAtCursor(text) {
        const ta = this._textarea.getElement()[0];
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
    _updateCounter() {
        if (this._counter === null) {
            return;
        }
        const n = this._textarea.getValue().length;
        this._counter.text(`${n} / ${this._counterMax} ${this._counterLabel}`);
        this._counter.removeClass('text-muted text-warning text-danger');
        if (n <= this._counterMax) {
            this._counter.addClass('text-muted');
        }
        else if (n <= this._counterMax * 2) {
            this._counter.addClass('text-warning');
        }
        else {
            this._counter.addClass('text-danger');
        }
    }
}
exports.PlaceholderTextarea = PlaceholderTextarea;
