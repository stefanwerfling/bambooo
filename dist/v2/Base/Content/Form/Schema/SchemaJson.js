"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaJson = void 0;
/**
 * SchemaJson - JSON helpers of the schema form (format, parse with the field path, object check)
 */
class SchemaJson {
    /**
     * Pretty JSON, empty string for undefined
     * @param {unknown} value
     * @returns {string}
     */
    static format(value) {
        if (value === undefined) {
            return '';
        }
        return JSON.stringify(value, null, 2);
    }
    /**
     * Parse JSON (throws an Error naming the field)
     * @param {string} text
     * @param {string} field
     * @returns {unknown}
     */
    static parse(text, field) {
        try {
            return JSON.parse(text);
        }
        catch (e) {
            throw new Error(`${field}: invalid JSON (${e instanceof Error ? e.message : String(e)})`);
        }
    }
    /**
     * Plain object check
     * @param {unknown} value
     * @returns {boolean}
     */
    static isObject(value) {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }
}
exports.SchemaJson = SchemaJson;
