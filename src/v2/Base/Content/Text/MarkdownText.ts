import {Widget, WidgetOptions} from '../../Widget';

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
export class MarkdownText extends Widget {

    /**
     * Constructor
     * @param {MarkdownTextOptions} opt
     */
    public constructor(opt?: MarkdownTextOptions) {
        const options: MarkdownTextOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-markdown'].concat(options.class);

        super(options);

        this.setText(options.text ?? '');
    }

    /**
     * Inline nodes of a line: **bold**, *italic*, `code`
     * @param {string} text
     * @returns {Node[]}
     */
    public static inline(text: string): Node[] {
        const nodes: Node[] = [];
        const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/gu;
        let last = 0;

        for (const m of text.matchAll(re)) {
            const index = m.index;

            if (index > last) {
                nodes.push(document.createTextNode(text.slice(last, index)));
            }

            const token = m[0];
            let el: HTMLElement;

            if (token.startsWith('`')) {
                el = document.createElement('code');
                el.textContent = token.slice(1, -1);
            } else if (token.startsWith('**')) {
                el = document.createElement('strong');
                el.textContent = token.slice(2, -2);
            } else {
                el = document.createElement('em');
                el.textContent = token.slice(1, -1);
            }

            nodes.push(el);
            last = index + token.length;
        }

        if (last < text.length) {
            nodes.push(document.createTextNode(text.slice(last)));
        }

        return nodes;
    }

    /**
     * Append the inline nodes of a line to an element
     * @param {JQuery} target
     * @param {string} text
     */
    public static appendInline(target: JQuery, text: string): void {
        for (const node of MarkdownText.inline(text)) {
            target[0]?.appendChild(node);
        }
    }

    /**
     * Set the markdown text
     * @param {string} text
     */
    public setText(text: string): void {
        this._element.empty();

        const lines = text.replace(/\r\n/gu, '\n').split('\n');
        let paragraph: string[] = [];
        let list: JQuery|null = null;
        let code: string[]|null = null;

        const flush = (): void => {
            if (paragraph.length > 0) {
                MarkdownText.appendInline(jQuery('<p/>').appendTo(this._element), paragraph.join(' '));
                paragraph = [];
            }
        };

        for (const line of lines) {
            if (code !== null) {
                if (line.trim().startsWith('```')) {
                    jQuery('<pre class="bg-body-tertiary p-2 rounded"/>').append(jQuery('<code/>').text(code.join('\n'))).appendTo(this._element);
                    code = null;
                } else {
                    code.push(line);
                }

                continue;
            }

            if (line.trim().startsWith('```')) {
                flush();
                list = null;
                code = [];
                continue;
            }

            const heading = /^(#{1,3})\s+(.*)$/u.exec(line);
            const bullet = /^\s*(?:[-*]|\d+\.)\s+(.*)$/u.exec(line);

            if (heading !== null) {
                flush();
                list = null;
                MarkdownText.appendInline(jQuery(`<h${(heading[1] ?? '#').length + 4}/>`).appendTo(this._element), heading[2] ?? '');
            } else if (bullet !== null) {
                flush();

                const ordered = /^\s*\d+\./u.test(line);

                if (list === null || list.is('ol') !== ordered) {
                    list = jQuery(ordered ? '<ol/>' : '<ul/>').appendTo(this._element);
                }

                MarkdownText.appendInline(jQuery('<li/>').appendTo(list), bullet[1] ?? '');
            } else if (line.trim() === '') {
                flush();
                list = null;
            } else {
                list = null;
                paragraph.push(line.trim());
            }
        }

        if (code !== null) {
            jQuery('<pre class="bg-body-tertiary p-2 rounded"/>').append(jQuery('<code/>').text(code.join('\n'))).appendTo(this._element);
        }

        flush();
    }

}
