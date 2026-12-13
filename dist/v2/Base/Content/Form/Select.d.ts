import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * SelectOption (key and value are set as text, not parsed as HTML)
 */
export type SelectOption = {
    key: string;
    value: string;
    style?: string;
};
/**
 * SelectChangeFn
 */
export type SelectChangeFn = (value: string) => void;
/**
 * Select options
 */
export type SelectOptions = WidgetOptions & {
    values?: SelectOption[];
    change?: SelectChangeFn;
    selectedValue?: string;
    readOnly?: boolean;
};
/**
 * Select object
 */
export declare class Select extends Widget implements IReadOnly {
    /**
     * selected value
     * @protected
     * @member {string}
     */
    protected _selectedValue: string;
    /**
     * Constructor
     * @param {SelectOptions} opt
     */
    constructor(opt?: SelectOptions);
    /**
     * setValues
     * @param {SelectOption[]} options
     */
    setValues(options: SelectOption[]): void;
    /**
     * addValue
     * @param {SelectOption} option
     */
    addValue(option: SelectOption): void;
    /**
     * Return true when an option has the key
     * @param {string} key
     * @returns {boolean}
     */
    hasValue(key: string): boolean;
    /**
     * clearValues
     */
    clearValues(): void;
    /**
     * setChangeFn
     * @param {SelectChangeFn} onChangeFn
     */
    setChangeFn(onChangeFn: SelectChangeFn): void;
    /**
     * setSelectedValue
     * @param {string} value
     */
    setSelectedValue(value: string): void;
    /**
     * getSelectedValue
     * @returns {string}
     */
    getSelectedValue(): string;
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
