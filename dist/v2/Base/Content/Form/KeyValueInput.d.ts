import { Widget, WidgetOptions } from '../../Widget';
/**
 * Control of a KeyValueInput cell
 */
export type KeyValueControl = {
    getElement(): JQuery;
    getValue(): unknown;
};
/**
 * Creates the control of a key (string) or a value
 */
export type KeyValueControlFn = (value: unknown) => KeyValueControl;
/**
 * KeyValueInput options
 */
export type KeyValueInputOptions = WidgetOptions & {
    value?: Record<string, unknown>;
    /**
     * control of a key, default a text input
     */
    keyControl?: KeyValueControlFn;
    /**
     * control of a value, default a text input
     */
    valueControl?: KeyValueControlFn;
    /**
     * column titles
     */
    keyTitle?: string;
    valueTitle?: string;
    /**
     * icon between key and value (Font Awesome), default an arrow
     */
    separator?: string;
    /**
     * text of the add button, default 'Add'
     */
    addText?: string;
    readOnly?: boolean;
};
/**
 * KeyValueInput - a record as rows key → value with add / remove instead of JSON; the app supplies the controls
 * (e.g. a path picker as key, a typed value or another picker as value). Rows with an empty key are left out.
 */
export declare class KeyValueInput extends Widget {
    /**
     * rows
     * @protected
     * @member {{row: JQuery, key: KeyValueControl, value: KeyValueControl}[]}
     */
    protected _rows: {
        row: JQuery;
        key: KeyValueControl;
        value: KeyValueControl;
    }[];
    /**
     * row container
     * @protected
     * @member {JQuery}
     */
    protected _list: JQuery;
    /**
     * options
     * @protected
     * @member {KeyValueInputOptions}
     */
    protected _options: KeyValueInputOptions;
    /**
     * Constructor
     * @param {KeyValueInputOptions} opt
     */
    constructor(opt?: KeyValueInputOptions);
    /**
     * Add a row
     * @param {string} key
     * @param {unknown} value
     */
    addRow(key: string, value: unknown): void;
    /**
     * Value (rows with an empty key are left out; throws on a duplicate key or an invalid value)
     * @returns {Record<string, unknown>}
     */
    getValue(): Record<string, unknown>;
    /**
     * Number of rows
     * @returns {number}
     */
    count(): number;
}
