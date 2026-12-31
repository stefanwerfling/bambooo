import { Widget, WidgetOptions } from '../../../Widget';
import { PathItem, PathTexts } from './PathItem';
import { PathMenu } from './PathMenu';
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
export declare class TemplateInput extends Widget {
    /**
     * placeholder pattern
     */
    static readonly TOKEN: RegExp;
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
    protected _range: Range | null;
    /**
     * chip being replaced
     * @protected
     * @member {HTMLElement|null}
     */
    protected _replace: HTMLElement | null;
    /**
     * menu opened by typing `{{` (removed on pick)
     * @protected
     * @member {boolean}
     */
    protected _trigger: boolean;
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
    constructor(opt?: TemplateInputOptions);
    /**
     * Value: the text with `{{token}}` placeholders
     * @returns {string}
     */
    getValue(): string;
    /**
     * Set the value
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Set the known values (refreshes the chips)
     * @param {PathItem[]} items
     */
    setItems(items: PathItem[]): void;
    /**
     * Events
     * @param {JQuery} button
     * @protected
     */
    protected _bind(button: JQuery): void;
    /**
     * Insert a token at the caret (or replace the clicked chip)
     * @param {string} token
     * @protected
     */
    protected _insert(token: string): void;
    /**
     * Focus the editor with the caret after a node
     * @param {Node} node
     * @protected
     */
    protected _caretAfter(node: Node): void;
    /**
     * Remember the caret when it is inside the editor
     * @protected
     */
    protected _saveCaret(): void;
    /**
     * Focus the editor at the remembered caret
     * @protected
     */
    protected _restoreCaret(): void;
    /**
     * Text right before the caret (inside one text node)
     * @param {number} length
     * @returns {string}
     * @protected
     */
    protected _beforeCaret(length: number): string;
    /**
     * Chip of a token
     * @param {string} token
     * @returns {HTMLElement}
     * @protected
     */
    protected _chip(token: string): HTMLElement;
    /**
     * Append text with line breaks
     * @param {HTMLElement} target
     * @param {string} text
     * @protected
     */
    protected _appendText(target: HTMLElement, text: string): void;
    /**
     * Text of the editor content: chips as `{{token}}`, br / blocks as new lines
     * @param {Node} node
     * @returns {string}
     * @protected
     */
    protected static _serialize(node: Node): string;
}
