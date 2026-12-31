import { Widget, WidgetOptions } from '../../Widget';
/**
 * MarkdownText options
 */
export type MarkdownTextOptions = WidgetOptions & {
    /**
     * markdown text
     */
    text?: string;
};
/**
 * MarkdownText - shows a small, safe markdown subset as DOM nodes (no HTML is parsed): paragraphs, headings `#`..`###`,
 * lists `- ` / `1. `, `**bold**`, `*italic*`, `` `code` `` and fenced code blocks. Meant for help and docs texts of
 * plugins; links and images are not supported, so the text can not inject anything.
 */
export declare class MarkdownText extends Widget {
    /**
     * Constructor
     * @param {MarkdownTextOptions} opt
     */
    constructor(opt?: MarkdownTextOptions);
    /**
     * Inline nodes of a line: **bold**, *italic*, `code`
     * @param {string} text
     * @returns {Node[]}
     */
    static inline(text: string): Node[];
    /**
     * Append the inline nodes of a line to an element
     * @param {JQuery} target
     * @param {string} text
     */
    static appendInline(target: JQuery, text: string): void;
    /**
     * Set the markdown text
     * @param {string} text
     */
    setText(text: string): void;
}
