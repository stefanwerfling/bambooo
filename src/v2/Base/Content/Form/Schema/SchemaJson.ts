/**
 * SchemaJson - JSON helpers of the schema form (format, parse with the field path, object check)
 */
export class SchemaJson {

    /**
     * Pretty JSON, empty string for undefined
     * @param {unknown} value
     * @returns {string}
     */
    public static format(value: unknown): string {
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
    public static parse(text: string, field: string): unknown {
        try {
            return JSON.parse(text) as unknown;
        } catch (e) {
            throw new Error(`${field}: invalid JSON (${e instanceof Error ? e.message : String(e)})`);
        }
    }

    /**
     * Plain object check
     * @param {unknown} value
     * @returns {boolean}
     */
    public static isObject(value: unknown): value is Record<string, unknown> {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }

}
