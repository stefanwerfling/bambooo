/**
 * Helpers to put data into HTML safely. Many bambooo APIs that take `string|JQuery` append a string as HTML (on
 * purpose, so callers can pass markup). Data from users or a server (names, labels, messages) must therefore be
 * passed as text: either escaped with {@link UtilHtml.escape} or as a text node from {@link UtilHtml.text}.
 */
export declare class UtilHtml {
    /**
     * Escape a value for HTML text and quoted attribute values
     * @param {unknown} value null and undefined become ''
     * @returns {string}
     */
    static escape(value: unknown): string;
    /**
     * A text node as JQuery: can be passed to every API that takes `string|JQuery` and is never parsed as HTML
     * @param {unknown} value null and undefined become ''
     * @returns {JQuery<Text>}
     */
    static text(value: unknown): JQuery<Text>;
}
