import {Summernote, SummernoteOptions} from '../Form/Summernote.js';
import {PlaceholderEntry, PlaceholderGroup, PlaceholderPickerDialog, PlaceholderPickerDialogOptions} from './PlaceholderPickerDialog.js';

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
export class PlaceholderSummernote extends Summernote {

    /**
     * placeholder catalog
     * @protected
     * @member {PlaceholderGroup[]}
     */
    protected _groups: PlaceholderGroup[] = [];

    /**
     * placeholder picker
     * @protected
     * @member {PlaceholderPickerDialog}
     */
    protected _picker!: PlaceholderPickerDialog;

    /**
     * key → chip label lookup
     * @protected
     * @member {Map<string, string>}
     */
    protected _keyToLabel: Map<string, string> = new Map();

    /**
     * toolbar button tooltip
     * @protected
     * @member {string}
     */
    protected _buttonTitle: string = 'Insert placeholder';

    /**
     * true once our own fields are set (guards the base ctor's early create()).
     * @protected
     * @member {boolean}
     */
    protected _catalogReady: boolean = false;

    /**
     * Constructor
     * @param {PlaceholderSummernoteOptions} opt
     */
    public constructor(opt: PlaceholderSummernoteOptions) {
        // enable/value are applied AFTER our own create() — the base ctor's
        // create() is a guarded no-op here, so its enable/value would target an
        // uninitialised editor.
        const superOpt: SummernoteOptions = {...opt};
        const groups = opt.groups;
        const enable = superOpt.enable;
        const value = superOpt.value;
        delete superOpt.enable;
        delete superOpt.value;

        super(superOpt);

        this._groups = groups;
        this._buttonTitle = opt.buttonTitle ?? 'Insert placeholder';
        this._picker = new PlaceholderPickerDialog({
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
    protected override create(focus: boolean): void {
        if (!this._catalogReady) {
            return;
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const $sn = this._element as any;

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
                onInit: (): void => {
                    this._attachChipClickHandler();
                }
            }
        });
    }

    /**
     * Wire-value → editor: convert `{known_key}` occurrences to chip spans.
     * @param {string} value
     */
    public override setValue(value: string): void {
        const html = this._tokensToChips(value === '' ? '<p></p>' : value);
        super.setValue(html);
    }

    /**
     * Editor → wire-value: convert chip spans back to plain `{key}` tokens.
     * @returns {string}
     */
    public override getValue(): string {
        const html = super.getValue();
        return PlaceholderSummernote._chipsToTokens(html);
    }

    /**
     * The placeholder picker.
     * @returns {PlaceholderPickerDialog}
     */
    public getPicker(): PlaceholderPickerDialog {
        return this._picker;
    }

    /**
     * Build the custom summernote toolbar button.
     * @param {unknown} _context
     * @protected
     * @returns {unknown}
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    protected _buildPlaceholderButton(_context: unknown): any {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const ns: any = (jQuery as any).summernote;
        const ui = ns && ns.ui;

        if (ui && typeof ui.button === 'function') {
            return ui.button({
                contents: '<i class="fas fa-tag"></i>',
                tooltip: this._buttonTitle,
                click: (): void => this._openInsertPicker()
            }).render();
        }

        const $btn = jQuery(
            `<button type="button" class="note-btn btn btn-default btn-sm" title="${this._buttonTitle}"><i class="fas fa-tag"></i></button>`
        );
        $btn.on('click', (): void => this._openInsertPicker());
        return $btn;
    }

    /**
     * Insert a chip at the caret via summernote `pasteHTML`.
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    protected _insertChip(entry: PlaceholderEntry, group: PlaceholderGroup): void {
        const label = this._keyToLabel.get(entry.key) ?? `${group.label} · ${entry.label}`;
        const html = PlaceholderSummernote._renderChipHtml(entry.key, label);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (this._element as any).summernote('pasteHTML', html);
    }

    /**
     * Swap a chip's key + label (edit mode).
     * @param {HTMLElement} chip
     * @param {PlaceholderEntry} entry
     * @param {PlaceholderGroup} group
     * @protected
     */
    protected _replaceChip(chip: HTMLElement, entry: PlaceholderEntry, group: PlaceholderGroup): void {
        const label = this._keyToLabel.get(entry.key) ?? `${group.label} · ${entry.label}`;
        chip.setAttribute('data-tpl-key', entry.key);
        chip.textContent = label;
    }

    /**
     * Open the picker in insert-mode.
     * @protected
     */
    protected _openInsertPicker(): void {
        this._picker.showInsert((entry, group): void => {
            this._insertChip(entry, group);
        });
    }

    /**
     * Open the picker in edit-mode for a chip.
     * @param {HTMLElement} chip
     * @protected
     */
    protected _openEditPicker(chip: HTMLElement): void {
        const currentKey = chip.getAttribute('data-tpl-key') ?? '';
        this._picker.showEdit(
            currentKey,
            (entry, group): void => {
                this._replaceChip(chip, entry, group);
            },
            (): void => {
                chip.remove();
            }
        );
    }

    /**
     * Delegate chip clicks (inside summernote's `.note-editable`) to the editor.
     * @protected
     */
    protected _attachChipClickHandler(): void {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const $sn = this._element as any;
        const $editable = $sn.siblings('.note-editor').find('.note-editable');

        if ($editable.length === 0) {
            console.warn('PlaceholderSummernote: no .note-editable found, chip clicks will not work');
            return;
        }

        $editable.on('click', '.tpl-placeholder', (ev: JQuery.ClickEvent): void => {
            ev.preventDefault();
            ev.stopPropagation();
            this._openEditPicker(ev.currentTarget as HTMLElement);
        });
    }

    /**
     * Convert `{known_key}` occurrences to chip spans (unknown keys stay literal).
     * @param {string} html
     * @protected
     * @returns {string}
     */
    protected _tokensToChips(html: string): string {
        const pattern = /\{([a-z_]+)\}/g;
        return html.replace(pattern, (match, key: string): string => {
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
    protected static _renderChipHtml(key: string, label: string): string {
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
    protected static _chipsToTokens(html: string): string {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = html;
        const chips = wrapper.querySelectorAll<HTMLElement>('span.tpl-placeholder');
        chips.forEach((chip): void => {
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
    protected static _escapeHtml(s: string): string {
        return s
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

}
