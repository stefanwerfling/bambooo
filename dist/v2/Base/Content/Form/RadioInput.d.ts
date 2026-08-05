import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * RadioInputClickFn
 */
export type RadioInputClickFn = () => void;
/**
 * RadioInput options
 */
export type RadioInputOptions = WidgetOptions & {
    radioName: string;
    radioValue: string;
    nameInput: string;
    inputValue?: string;
    checked?: boolean;
    clickRadio?: RadioInputClickFn;
    readOnly?: boolean;
};
/**
 * RadioInput object
 */
export declare class RadioInput extends Widget implements IReadOnly {
    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _inputRadio: JQuery<HTMLInputElement>;
    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;
    /**
     * Constructor
     * @param {RadioInputOptions} opt
     */
    constructor(opt: RadioInputOptions);
    /**
     * Set input value
     * @param {string} value
     */
    setInputValue(value: string): void;
    /**
     * Return the input value
     * @returns {string}
     */
    getInputValue(): string;
    /**
     * is box checked
     * @returns {boolean}
     */
    isChecked(): boolean;
    /**
     * Set the box checked or remove checked
     * @param {boolean} checked
     */
    setChecked(checked: boolean): void;
    /**
     * Set input read only
     * @param {boolean} readonly
     */
    setInputReadOnly(readonly: boolean): void;
    /**
     * Is input read only
     * @returns {boolean}
     */
    isInputReadOnly(): boolean;
    /**
     * Set the onclick function for the radio input
     * @param {RadioInputClickFn} fn
     */
    setOnClickFnRadio(fn: RadioInputClickFn): void;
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
