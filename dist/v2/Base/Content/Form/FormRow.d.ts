import { Widget, WidgetOptions } from '../../Widget';
/**
 * FormRowColType
 */
export declare enum FormRowColType {
    none = 0,
    sm = 1,
    lg = 2,
    auto = 3
}
/**
 * FormRow options
 */
export type FormRowOptions = WidgetOptions & {
    style?: string;
};
/**
 * FormRow object
 */
export declare class FormRow extends Widget {
    /**
     * Constructor
     * @param {FormRowOptions} opt
     */
    constructor(opt?: FormRowOptions);
    /**
     * Create a col element
     * @param {number} size
     * @param {FormRowColType} colType
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    createCol(size: number, colType?: FormRowColType, addClass?: string): JQuery<HTMLDivElement>;
    /**
     * Create auto col element
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    createAutoCol(addClass?: string): JQuery<HTMLDivElement>;
}
