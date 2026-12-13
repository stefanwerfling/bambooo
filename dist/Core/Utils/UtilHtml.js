"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UtilHtml = void 0;
/**
 * Helpers to put data into HTML safely. Many bambooo APIs that take `string|JQuery` append a string as HTML (on
 * purpose, so callers can pass markup). Data from users or a server (names, labels, messages) must therefore be
 * passed as text: either escaped with {@link UtilHtml.escape} or as a text node from {@link UtilHtml.text}.
 */
class UtilHtml {
    /**
     * Escape a value for HTML text and quoted attribute values
     * @param {unknown} value null and undefined become ''
     * @returns {string}
     */
    static escape(value) {
        if (value === null || value === undefined) {
            return '';
        }
        return String(value)
            .replace(/&/gu, '&amp;')
            .replace(/</gu, '&lt;')
            .replace(/>/gu, '&gt;')
            .replace(/"/gu, '&quot;')
            .replace(/'/gu, '&#39;');
    }
    /**
     * A text node as JQuery: can be passed to every API that takes `string|JQuery` and is never parsed as HTML
     * @param {unknown} value null and undefined become ''
     * @returns {JQuery<Text>}
     */
    static text(value) {
        return jQuery(document.createTextNode(value === null || value === undefined ? '' : String(value)));
    }
}
exports.UtilHtml = UtilHtml;
