"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemplateInput = void 0;
const Lang_1 = require("../../../../Lang/Lang");
const Widget_1 = require("../../../Widget");
const PathMenu_1 = require("./PathMenu");
/**
 * TemplateInput - text with `{{token}}` placeholders shown as chips: insert by button or by typing `{{`, a click on
 * a chip picks another value, Backspace removes it; unknown tokens are marked. The value is plain text.
 */
class TemplateInput extends Widget_1.Widget {
    /**
     * placeholder pattern
     */
    static TOKEN = /\{\{\s*([^{}]+?)\s*\}\}/gu;
    /**
     * editable element
     * @protected
     * @member {JQuery}
     */
    _editor;
    /**
     * menu
     * @protected
     * @member {PathMenu}
     */
    _menu;
    /**
     * multi-line
     * @protected
     * @member {boolean}
     */
    _multiline;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    _readOnly;
    /**
     * last caret inside the editor
     * @protected
     * @member {Range|null}
     */
    _range = null;
    /**
     * chip being replaced
     * @protected
     * @member {HTMLElement|null}
     */
    _replace = null;
    /**
     * menu opened by typing `{{` (removed on pick)
     * @protected
     * @member {boolean}
     */
    _trigger = false;
    /**
     * token of an item
     * @protected
     * @member {TemplateTokenFn}
     */
    _toToken;
    /**
     * item path of a token
     * @protected
     * @member {TemplateTokenTextFn}
     */
    _tokenPath;
    /**
     * Constructor
     * @param {TemplateInputOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div/>');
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
        this._toToken = options.toToken ?? ((item) => item.path);
        this._tokenPath = options.tokenPath ?? ((token) => token);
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
            .attr('title', options.texts?.insert ?? Lang_1.Lang.t('Insert a value'))
            .append(jQuery('<i class="fa-solid fa-plus" aria-hidden="true"/>'), document.createTextNode(' {{ }}'))
            .appendTo(group);
        this._menu = new PathMenu_1.PathMenu({
            items: options.items,
            texts: options.texts,
            search: true,
            onPick: (item) => {
                this._insert(this._toToken(item));
            },
            onClose: () => {
                this._trigger = false;
                this._replace = null;
                this._restoreCaret();
            }
        });
        host.append(this._menu.getElement());
        if (this._readOnly) {
            button.hide();
        }
        else {
            this._bind(button);
        }
        this.setValue(options.value ?? '');
    }
    /**
     * Value: the text with `{{token}}` placeholders
     * @returns {string}
     */
    getValue() {
        const editor = this._editor.get(0);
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
    setValue(value) {
        const editor = this._editor.get(0);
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
    setItems(items) {
        this._menu.setItems(items);
        this._editor.find('.bambooo-tpl-chip').each((_i, el) => {
            jQuery(el).replaceWith(this._chip(`${jQuery(el).attr('data-token')}`));
        });
    }
    /**
     * Events
     * @param {JQuery} button
     * @protected
     */
    _bind(button) {
        const editor = this._editor;
        editor.on('keydown', (e) => {
            if (e.key !== 'Enter') {
                return;
            }
            e.preventDefault();
            if (this._multiline) {
                document.execCommand('insertLineBreak');
            }
        });
        editor.on('paste', (e) => {
            const data = e.originalEvent?.clipboardData?.getData('text/plain');
            e.preventDefault();
            if (data !== undefined) {
                document.execCommand('insertText', false, this._multiline ? data : data.replace(/\r?\n/gu, ' '));
            }
        });
        editor.on('keyup mouseup', () => {
            this._saveCaret();
        });
        editor.on('input', () => {
            this._saveCaret();
            if (this._beforeCaret(2) === '{{') {
                this._trigger = true;
                this._replace = null;
                this._menu.open();
            }
        });
        editor.on('blur', () => {
            this._saveCaret();
            // typed or pasted placeholders become chips
            if (editor.get(0)?.textContent?.match(/\{\{[^{}]+\}\}/u) !== null && !this._menu.isOpen()) {
                this.setValue(this.getValue());
                this._range = null;
            }
        });
        editor.on('click', '.bambooo-tpl-chip', (e) => {
            e.preventDefault();
            this._replace = e.currentTarget;
            this._trigger = false;
            this._menu.open();
        });
        button.on('click', () => {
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
    _insert(token) {
        const chip = this._chip(token);
        const editor = this._editor.get(0);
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
    _caretAfter(node) {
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
    _saveCaret() {
        const selection = window.getSelection();
        const editor = this._editor.get(0);
        if (selection !== null && selection.rangeCount > 0 && editor.contains(selection.getRangeAt(0).startContainer)) {
            this._range = selection.getRangeAt(0).cloneRange();
        }
    }
    /**
     * Focus the editor at the remembered caret
     * @protected
     */
    _restoreCaret() {
        const editor = this._editor.get(0);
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
    _beforeCaret(length) {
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
    _chip(token) {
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
        icon.className = `fa-solid ${PathMenu_1.PathMenu.ICONS[item?.type ?? 'unknown'] ?? PathMenu_1.PathMenu.ICONS.unknown}`;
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
    _appendText(target, text) {
        text.split('\n').forEach((line, index) => {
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
    static _serialize(node) {
        let text = '';
        node.childNodes.forEach((child) => {
            if (child instanceof Text) {
                text += child.data;
            }
            else if (child instanceof HTMLBRElement) {
                text += '\n';
            }
            else if (child instanceof HTMLElement && child.dataset.token !== undefined) {
                text += `{{${child.dataset.token}}}`;
            }
            else if (child instanceof HTMLElement) {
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
exports.TemplateInput = TemplateInput;
