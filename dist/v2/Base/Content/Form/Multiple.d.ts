import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
import { SelectOption } from './Select';
/**
 * Multiple options
 */
export type MultipleOptions = WidgetOptions & {
    limit?: number;
    values?: SelectOption[];
    value?: string[];
    readOnly?: boolean;
};
/**
 * Multiple (select2 multi-select wrapper)
 */
export declare class Multiple extends Widget implements IReadOnly {
    /**
     * Limit
     * @protected
     * @member {number}
     */
    protected _limit: number;
    /**
     * Constructor
     * @param {MultipleOptions} opt
     */
    constructor(opt?: MultipleOptions);
    /**
     * Reload the select2 instance
     * @protected
     */
    protected _reload(): void;
    /**
     * Set limit
     * @param {number} limit
     */
    setLimit(limit: number): void;
    /**
     * Add value
     * @param {SelectOption} option
     */
    addValue(option: SelectOption): void;
    /**
     * clearValues
     */
    clearValues(): void;
    /**
     * setValue
     * @param {string[]} values
     */
    setValue(values: string[]): void;
    /**
     * getValue
     * @returns {string[]}
     */
    getValue(): string[];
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
