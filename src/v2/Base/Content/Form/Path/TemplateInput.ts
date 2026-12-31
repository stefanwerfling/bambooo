import {Lang} from '../../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../../Widget';
import {PathItem, PathTexts} from './PathItem';
import {PathMenu} from './PathMenu';

/**
 * Token text of a picked item (inside the braces)
 */
export type TemplateTokenFn = (item: PathItem) => string;

/**
 * Text (chip label, item path) of a token
 */
export type TemplateTokenTextFn = (token: string) => string;

/**
 * TemplateInput options
 */
export type TemplateInputOptions = WidgetOptions & {
    value?: string;
    items?: PathItem[];
    multiline?: boolean;
    readOnly?: boolean;
    placeholder?: string;

    /**
     * token of a picked item, default its path (`{{order.total}}`)
     */
    toToken?: TemplateTokenFn;

    /**
     * item path of a token (to show its label / mark unknown ones), default the token
     */
    tokenPath?: TemplateTokenTextFn;
    texts?: PathTexts & {

        /**
         * title of the insert button, default 'Insert a value'
         */
        insert?: string;
    };
};

/**
 * TemplateInput - text with `{{token}}` placeholders shown as chips: insert by button or by typing `{{`, a click on
 * a chip picks another value, Backspace removes it; unknown tokens are marked. The value is plain text.
 */
export class TemplateInput extends Widget {

    /**
     * placeholder pattern
     */
    public static readonly TOKEN = /\{\{\s*([^{}]+?)\s*\}\}/gu;

    /**
     * editable element
     * @protected
     * @member {JQuery}
     */
    protected _editor: JQuery;

    /**
     * menu
     * @protected
     * @member {PathMenu}
     */
    protected _menu: PathMenu;

    /**
     * multi-line
     * @protected
     * @member {boolean}
     */
    protected _multiline: boolean;

    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;

    /**
     * last caret inside the editor
     * @protected
     * @member {Range|null}
     */
    protected _range: Range|null = null;

    /**
     * chip being replaced
     * @protected
     * @member {HTMLElement|null}
     */
    protected _replace: HTMLElement|null = null;

    /**
     * menu opened by typing `{{` (removed on pick)
     * @protected
     * @member {boolean}
     */
    protected _trigger: boolean = false;

    /**
     * token of an item
     * @protected
     * @member {TemplateTokenFn}
     */
    protected _toToken: TemplateTokenFn;

    /**
     * item path of a token
     * @protected
     * @member {TemplateTokenTextFn}
     */
    protected _tokenPath: TemplateTokenTextFn;

    /**
     * Constructor
     * @param {TemplateInputOptions} opt
     */
    public constructor(opt?: TemplateInputOptions) {
        const options: TemplateInputOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-template-input'].concat(options.class);

        super(options);

        this._multiline = options.multiline === true;
        this._readOnly = options.readOnly === true;
        this._toToken = options.toToken ?? ((item: PathItem): string => item.path);
        this._tokenPath = options.tokenPath ?? ((token: string): string => token);

        const host = jQuery('<div class="bambooo-path-host"/>').appendTo(this._element);
        const group = jQuery('<div class="input-group"/>').appendTo(host);

        this._editor = jQuery('<div class="form-control bambooo-tpl" spellcheck="false"/>')
        .attr('contenteditable', this._readOnly ? 'false' : 'true')
        .attr('data-multiline', this._multiline ? '1' : '0')
        .attr('data-placeholder', options.placeholder ?? '')
        .attr('role', 'textbox')
        .attr('aria-multiline', this._multiline ? 'true' : 'false')
        .appendTo(group);

        const button = jQuery('<button type="button" class="btn btn-outline-secondary"/>')
        .attr('title', options.texts?.insert ?? Lang.t('Insert a value'))
        .append(jQuery('<i class="fa-solid fa-plus" aria-hidden="true"/>'), document.createTextNode(' {{ }}'))
        .appendTo(group);

        this._menu = new PathMenu({
            items: options.items,
            texts: options.texts,
            search: true,
            onPick: (item: PathItem): void => {
                this._insert(this._toToken(item));
            },
            onClose: (): void => {
                this._trigger = false;
                this._replace = null;
                this._restoreCaret();
            }
        });

        host.append(this._menu.getElement());

        if (this._readOnly) {
            button.hide();
        } else {
            this._bind(button);
        }

        this.setValue(options.value ?? '');
    }

    /**
     * Value: the text with `{{token}}` placeholders
     * @returns {string}
     */
    public getValue(): string {
        const editor = this._editor.get(0) as HTMLElement;
        let text = TemplateInput._serialize(editor);

        if (editor.lastChild instanceof HTMLBRElement && text.endsWith('\n')) {
            text = text.slice(0, -1);
        }

        return this._multiline ? text : text.replace(/\n/gu, ' ');
    }

    /**
     * Set the value
     * @param {string} value
     */
    public setValue(value: string): void {
        const editor = this._editor.get(0) as HTMLElement;
        let last = 0;

        editor.replaceChildren();

        for (const match of value.matchAll(TemplateInput.TOKEN)) {
            this._appendText(editor, value.slice(last, match.index));
            editor.appendChild(this._chip(match[1]));
            last = (match.index ?? 0) + match[0].length;
        }

        this._appendText(editor, value.slice(last));

        if (value.endsWith('\n')) {
            editor.appendChild(document.createElement('br'));
        }
    }

    /**
     * Set the known values (refreshes the chips)
     * @param {PathItem[]} items
     */
    public setItems(items: PathItem[]): void {
        this._menu.setItems(items);

        this._editor.find('.bambooo-tpl-chip').each((_i: number, el: HTMLElement): void => {
            jQuery(el).replaceWith(this._chip(`${jQuery(el).attr('data-token')}`));
        });
    }

    /**
     * Events
     * @param {JQuery} button
     * @protected
     */
    protected _bind(button: JQuery): void {
        const editor = this._editor;

        editor.on('keydown', (e: JQuery.KeyDownEvent): void => {
            if (e.key !== 'Enter') {
                return;
            }

            e.preventDefault();

            if (this._multiline) {
                document.execCommand('insertLineBreak');
            }
        });

        editor.on('paste', (e: JQuery.TriggeredEvent): void => {
            const data = (e.originalEvent as ClipboardEvent|undefined)?.clipboardData?.getData('text/plain');

            e.preventDefault();

            if (data !== undefined) {
                document.execCommand('insertText', false, this._multiline ? data : data.replace(/\r?\n/gu, ' '));
            }
        });

        editor.on('keyup mouseup', (): void => {
            this._saveCaret();
        });

        editor.on('input', (): void => {
            this._saveCaret();

            if (this._beforeCaret(2) === '{{') {
                this._trigger = true;
                this._replace = null;
                this._menu.open();
            }
        });

        editor.on('blur', (): void => {
            this._saveCaret();

            // typed or pasted placeholders become chips
            if (editor.get(0)?.textContent?.match(/\{\{[^{}]+\}\}/u) !== null && !this._menu.isOpen()) {
                this.setValue(this.getValue());
                this._range = null;
            }
        });

        editor.on('click', '.bambooo-tpl-chip', (e: JQuery.ClickEvent): void => {
            e.preventDefault();
            this._replace = e.currentTarget as HTMLElement;
            this._trigger = false;
            this._menu.open();
        });

        button.on('click', (): void => {
            if (this._menu.isOpen()) {
                this._menu.close();
                return;
            }

            this._replace = null;
            this._trigger = false;
            this._menu.open();
        });
    }

    /**
     * Insert a token at the caret (or replace the clicked chip)
     * @param {string} token
     * @protected
     */
    protected _insert(token: string): void {
        const chip = this._chip(token);
        const editor = this._editor.get(0) as HTMLElement;

        if (this._replace !== null && editor.contains(this._replace)) {
            this._replace.replaceWith(chip);
            this._replace = null;
            this._caretAfter(chip);
            return;
        }

        let range = this._range;

        if (range === null || !editor.contains(range.startContainer)) {
            range = document.createRange();
            range.selectNodeContents(editor);
            range.collapse(false);
        }

        if (this._trigger) {
            const node = range.startContainer;
            const offset = range.startOffset;

            if (node instanceof Text && offset >= 2 && node.data.slice(offset - 2, offset) === '{{') {
                node.deleteData(offset - 2, 2);
                range.setStart(node, offset - 2);
                range.collapse(true);
            }

            this._trigger = false;
        }

        range.deleteContents();
        range.insertNode(chip);
        this._caretAfter(chip);
    }

    /**
     * Focus the editor with the caret after a node
     * @param {Node} node
     * @protected
     */
    protected _caretAfter(node: Node): void {
        const range = document.createRange();

        range.setStartAfter(node);
        range.collapse(true);
        this._range = range;
        this._restoreCaret();
    }

    /**
     * Remember the caret when it is inside the editor
     * @protected
     */
    protected _saveCaret(): void {
        const selection = window.getSelection();
        const editor = this._editor.get(0) as HTMLElement;

        if (selection !== null && selection.rangeCount > 0 && editor.contains(selection.getRangeAt(0).startContainer)) {
            this._range = selection.getRangeAt(0).cloneRange();
        }
    }

    /**
     * Focus the editor at the remembered caret
     * @protected
     */
    protected _restoreCaret(): void {
        const editor = this._editor.get(0) as HTMLElement;

        editor.focus();

        if (this._range !== null && editor.contains(this._range.startContainer)) {
            const selection = window.getSelection();

            selection?.removeAllRanges();
            selection?.addRange(this._range);
        }
    }

    /**
     * Text right before the caret (inside one text node)
     * @param {number} length
     * @returns {string}
     * @protected
     */
    protected _beforeCaret(length: number): string {
        const range = this._range;

        if (range === null || !(range.startContainer instanceof Text)) {
            return '';
        }

        return range.startContainer.data.slice(Math.max(0, range.startOffset - length), range.startOffset);
    }

    /**
     * Chip of a token
     * @param {string} token
     * @returns {HTMLElement}
     * @protected
     */
    protected _chip(token: string): HTMLElement {
        const path = this._tokenPath(token);
        const item = this._menu.find(path);
        const known = item !== undefined || this._menu.getItems().length === 0;
        const chip = document.createElement('span');

        chip.className = 'bambooo-tpl-chip';
        chip.contentEditable = 'false';
        chip.dataset.token = token;
        chip.dataset.known = known ? '1' : '0';
        chip.title = item?.label === undefined ? `{{${token}}}` : `${item.label} – {{${token}}}`;

        const icon = document.createElement('i');

        icon.className = `fa-solid ${PathMenu.ICONS[item?.type ?? 'unknown'] ?? PathMenu.ICONS.unknown}`;
        icon.setAttribute('aria-hidden', 'true');
        chip.append(icon, document.createTextNode(item?.label ?? path));

        return chip;
    }

    /**
     * Append text with line breaks
     * @param {HTMLElement} target
     * @param {string} text
     * @protected
     */
    protected _appendText(target: HTMLElement, text: string): void {
        text.split('\n').forEach((line: string, index: number): void => {
            if (index > 0) {
                target.appendChild(document.createElement('br'));
            }

            if (line !== '') {
                target.appendChild(document.createTextNode(line));
            }
        });
    }

    /**
     * Text of the editor content: chips as `{{token}}`, br / blocks as new lines
     * @param {Node} node
     * @returns {string}
     * @protected
     */
    protected static _serialize(node: Node): string {
        let text = '';

        node.childNodes.forEach((child: ChildNode): void => {
            if (child instanceof Text) {
                text += child.data;
            } else if (child instanceof HTMLBRElement) {
                text += '\n';
            } else if (child instanceof HTMLElement && child.dataset.token !== undefined) {
                text += `{{${child.dataset.token}}}`;
            } else if (child instanceof HTMLElement) {
                const block = child.tagName === 'DIV' || child.tagName === 'P';

                if (block && text !== '' && !text.endsWith('\n')) {
                    text += '\n';
                }

                text += TemplateInput._serialize(child);
            }
        });

        return text;
    }

}
