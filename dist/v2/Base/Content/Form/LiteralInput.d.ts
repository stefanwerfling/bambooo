import { Widget, WidgetOptions } from '../../Widget';
/**
 * Type of a literal value
 */
export declare enum LiteralType {
    text = "text",
    number = "number",
    boolean = "boolean",
    json = "json"
}
/**
 * LiteralInput options
 */
export type LiteralInputOptions = WidgetOptions & {
    value?: unknown;
    readOnly?: boolean;
};
/**
 * LiteralInput - a fixed value with its type: text, number, yes / no or JSON (lists, objects, null); the type starts
 * from the value, so `5` stays a number and `"5"` a text.
 */
export declare class LiteralInput extends Widget {
    /**
     * type select
     * @protected
     * @member {JQuery}
     */
    protected _type: JQuery;
    /**
     * value control
     * @protected
     * @member {JQuery}
     */
    protected _control: JQuery;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * Constructor
     * @param {LiteralInputOptions} opt
     */
    constructor(opt?: LiteralInputOptions);
    /**
     * Name of a type for people
     * @param {string} type
     * @returns {string}
     */
    static typeLabel(type: string): string;
    /**
     * Type of a value
     * @param {unknown} value
     * @returns {LiteralType}
     */
    static typeOf(value: unknown): LiteralType;
    /**
     * Value (throws on an invalid number or JSON)
     * @returns {unknown}
     */
    getValue(): unknown;
    /**
     * Control for a type
     * @param {LiteralType} type
     * @param {unknown} value
     * @protected
     */
    protected _render(type: LiteralType, value: unknown): void;
}
