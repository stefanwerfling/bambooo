/**
 * SchemaJson - JSON helpers of the schema form (format, parse with the field path, object check)
 */
export declare class SchemaJson {
    /**
     * Pretty JSON, empty string for undefined
     * @param {unknown} value
     * @returns {string}
     */
    static format(value: unknown): string;
    /**
     * Parse JSON (throws an Error naming the field)
     * @param {string} text
     * @param {string} field
     * @returns {unknown}
     */
    static parse(text: string, field: string): unknown;
    /**
     * Plain object check
     * @param {unknown} value
     * @returns {boolean}
     */
    static isObject(value: unknown): value is Record<string, unknown>;
}
