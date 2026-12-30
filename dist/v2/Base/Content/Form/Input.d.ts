import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * InputType
 */
export declare enum InputType {
    text = "text",
    number = "number",
    range = "range",
    password = "password",
    colorpicker = "colorpicker",
    date = "date",
    datetime = "datetime",
    time = "time",
    daterange = "daterange"
}
/**
 * Input date ranges interface
 */
export interface InputDateRanges {
    [key: string]: string | any;
}
/**
 * Input type options
 */
export type InputTypeOptions = {
    ranges?: InputDateRanges;
    date_format?: string;
    time_format?: string;
    lang?: string;
};
/**
 * Input change callback (on every edit)
 */
export type InputChangeFn = (value: string) => void;
/**
 * Input options
 */
export type InputOptions = WidgetOptions & {
    type?: InputType;
    placeholder?: string;
    value?: string;
    typeOptions?: InputTypeOptions;
    readOnly?: boolean;
    change?: InputChangeFn;
};
/**
 * Input object
 */
export declare class Input extends Widget implements IReadOnly {
    /**
     * type
     * @protected
     * @member {InputType}
     */
    protected _type: InputType;
    /**
     * type options
     * @protected
     * @member {InputTypeOptions}
     */
    protected _typeOptions: InputTypeOptions;
    /**
     * input element
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;
    /**
     * Constructor
     * @param {InputOptions} opt
     */
    constructor(opt?: InputOptions);
    /**
     * Set the change callback, called on every edit (input and change events)
     * @param {InputChangeFn|null} onChangeFn
     */
    setChangeFn(onChangeFn: InputChangeFn | null): void;
    /**
     * Return the native input element
     * @returns {JQuery<HTMLInputElement>}
     */
    getInputElement(): JQuery<HTMLInputElement>;
    /**
     * setPlaceholder
     * @param {string} placeholder
     */
    setPlaceholder(placeholder: string): void;
    /**
     * setValue
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * getValue
     * @returns {string}
     */
    getValue(): string;
    /**
     * Set the value as number, use it by InputType.number
     * @param {number} num
     */
    setValueNum(num: number): void;
    /**
     * Return the value as number, use it by InputType.number
     * @returns {number}
     */
    getValueNum(): number;
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
