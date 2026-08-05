"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceholderSummernote = void 0;
const Summernote_js_1 = require("../Form/Summernote.js");
const PlaceholderPickerDialog_js_1 = require("./PlaceholderPickerDialog.js");
/**
 * PlaceholderSummernote — a placeholder-aware {@link Summernote}. Renders `{key}`
 * tokens as clickable chips inside the editor while the wire format stays plain
 * `{key}`; a toolbar button opens a {@link PlaceholderPickerDialog} (insert), and
 * clicking a chip re-opens it (edit/remove). Generalized from kavula's
 * PlaceholderSummernote. Requires the global summernote plugin.
 */
class PlaceholderSummernote extends Summernote_js_1.Summernote {
    /**
     * placeholder catalog
     * @protected
     * @member {PlaceholderGroup[]}
     */
    _groups = [];
    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    _picker;
    /**
     * key → chip label lookup
     * @protected
     * @member {Map<string, string>}
     */
    _keyToLabel = new Map();
    /**
     * toolbar button tooltip
     * @protected
     * @member {string}
     */
    _buttonTitle = 'Insert placeholder';
    /**
     * true once our own fields are set (guards the base ctor's early create()).
     * @protected
     * @member {boolean}
     */
    _catalogReady = false;
    /**
     * Constructor
     * @param {PlaceholderSummernoteOptions} opt
     */
    constructor(opt) {
        // enable/value are applied AFTER our own create() — the base ctor's
        // create() is a guarded no-op here, so its enable/value would target an
        // uninitialised editor.
        const superOpt = { ...opt };
        const groups = opt.groups;
        const enable = superOpt.enable;
        const value = superOpt.value;
        delete superOpt.enable;
        delete superOpt.value;
        super(superOpt);
        this._groups = groups;
        this._buttonTitle = opt.buttonTitle ?? 'Insert placeholder';
        this._picker = new PlaceholderPickerDialog_js_1.PlaceholderPickerDialog({
            groups: groups,
            ...(opt.pickerOptions ?? {})
        });
        for (const g of groups) {
            for (const p of g.placeholders) {
                this._keyToLabel.set(p.key, `${g.label} · ${p.label}`);
            }
        }
        this._catalogReady = true;
        this.create(false);
        if (enable !== undefined) {
            this.setEnable(enable);
        }
        if (value !== undefined) {
            this.setValue(value);
        }
    }
    /**
     * Initialize summernote with the custom toolbar/button + chip handler. The
     * base ctor calls this before our fields exist, so bail until ready.
     * @param {boolean} focus
     * @protected
     */
    create(focus) {
        if (!this._catalogReady) {
            return;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const $sn = this._element;
        if (typeof $sn.summernote !== 'function') {
            console.log('PlaceholderSummernote: Summernote plugin not found');
            return;
        }
        $sn.summernote({
            focus,
            height: 240,
            toolbar: [
                ['style', ['bold', 'italic', 'underline', 'clear']],
                ['font', ['strikethrough', 'superscript', 'subscript']],
                ['fontsize', ['fontsize']],
                ['color', ['color']],
                ['para', ['ul', 'ol', 'paragraph']],
                ['insert', ['link', 'placeholderPick']],
                ['view', ['fullscreen', 'codeview', 'help']]
            ],
            buttons: {
                placeholderPick: this._buildPlaceholderButton.bind(this)
            },
            callbacks: {
                onInit: () => {
                    this._attachChipClickHandler();
                }
            }
        });
    }
    /**
     * Wire-value → editor: convert `{known_key}` occurrences to chip spans.
     * @param {string} value
     */
    setValue(value) {
        const html = this._tokensToChips(value === '' ? '<p></p>' : value);
        super.setValue(html);
    }
    /**
     * Editor → wire-value: convert chip spans back to plain `{key}` tokens.
     * @returns {string}
     */
    getValue() {
        const html = super.getValue();
        return PlaceholderSummernote._chipsToTokens(html);
    }
    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    getPicker() {
        return this._picker;
    }
    /**
     * Build the custom summernote toolbar button.
     * @param {unknown} _context
     * @protected
     * @returns {unknown}
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _buildPlaceholderButton(_context) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const ns = jQuery.summernote;
        const ui = ns && ns.ui;
        if (ui && typeof ui.button === 'function') {
            return ui.button({
                contents: '<i class="fas fa-tag"></i>',
                tooltip: this._buttonTitle,
                click: () => this._openInsertPicker()
            }).render();
        }
        const $btn = jQuery(`<button type="button" class="note-btn btn btn-default btn-sm" title="${this._buttonTitle}"><i class="fas fa-tag"></i></button>`);
        $btn.on('click', () => this._openInsertPicker());
        return $btn;
    }
    /**
     * Insert a chip at the caret via summernote `pasteHTML`.
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    _insertChip(entry, group) {
        const label = this._keyToLabel.get(entry.key) ?? `${group.label} · ${entry.label}`;
        const html = PlaceholderSummernote._renderChipHtml(entry.key, label);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._element.summernote('pasteHTML', html);
    }
    /**
     * Swap a chip's key + label (edit mode).
     * @param {HTMLElement} chip
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    _replaceChip(chip, entry, group) {
        const label = this._keyToLabel.get(entry.key) ?? `${group.label} · ${entry.label}`;
        chip.setAttribute('data-tpl-key', entry.key);
        chip.textContent = label;
    }
    /**
     * Open the picker in insert-mode.
     * @protected
     */
    _openInsertPicker() {
        this._picker.showInsert((entry, group) => {
            this._insertChip(entry, group);
        });
    }
    /**
     * Open the picker in edit-mode for a chip.
     * @param {HTMLElement} chip
     * @protected
     */
    _openEditPicker(chip) {
        const currentKey = chip.getAttribute('data-tpl-key') ?? '';
        this._picker.showEdit(currentKey, (entry, group) => {
            this._replaceChip(chip, entry, group);
        }, () => {
            chip.remove();
        });
    }
    /**
     * Delegate chip clicks (inside summernote's `.note-editable`) to the editor.
     * @protected
     */
    _attachChipClickHandler() {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const $sn = this._element;
        const $editable = $sn.siblings('.note-editor').find('.note-editable');
        if ($editable.length === 0) {
            console.warn('PlaceholderSummernote: no .note-editable found, chip clicks will not work');
            return;
        }
        $editable.on('click', '.tpl-placeholder', (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            this._openEditPicker(ev.currentTarget);
        });
    }
    /**
     * Convert `{known_key}` occurrences to chip spans (unknown keys stay literal).
     * @param {string} html
     * @protected
     * @returns {string}
     */
    _tokensToChips(html) {
        const pattern = /\{([a-z_]+)\}/g;
        return html.replace(pattern, (match, key) => {
            const label = this._keyToLabel.get(key);
            if (!label) {
                return match;
            }
            return PlaceholderSummernote._renderChipHtml(key, label);
        });
    }
    /**
     * Render a chip span for a key/label.
     * @param {string} key
     * @param {string} label
     * @protected
     * @returns {string}
     */
    static _renderChipHtml(key, label) {
        const safeKey = PlaceholderSummernote._escapeHtml(key);
        const safeLabel = PlaceholderSummernote._escapeHtml(label);
        return `<span class="tpl-placeholder" data-tpl-key="${safeKey}" contenteditable="false">${safeLabel}</span>&nbsp;`;
    }
    /**
     * Convert chip spans back to plain `{key}` tokens.
     * @param {string} html
     * @protected
     * @returns {string}
     */
    static _chipsToTokens(html) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = html;
        const chips = wrapper.querySelectorAll('span.tpl-placeholder');
        chips.forEach((chip) => {
            const key = chip.getAttribute('data-tpl-key') ?? '';
            chip.replaceWith(document.createTextNode(`{${key}}`));
        });
        return wrapper.innerHTML;
    }
    /**
     * Escape HTML-special characters.
     * @param {string} s
     * @protected
     * @returns {string}
     */
    static _escapeHtml(s) {
        return s
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
}
exports.PlaceholderSummernote = PlaceholderSummernote;
