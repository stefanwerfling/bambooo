import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * CheckBoxClickFn
 */
export type CheckBoxClickFn = () => void;
/**
 * CheckBox options
 */
export type CheckBoxOptions = WidgetOptions & {
    label?: ComponentContent;
    checked?: boolean;
    click?: CheckBoxClickFn;
    readOnly?: boolean;
};
/**
 * CheckBox object
 */
export declare class CheckBox extends Widget implements IReadOnly {
    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>}
     */
    protected _label: JQuery<HTMLLabelElement>;
    /**
     * Constructor
     * @param {CheckBoxOptions} opt
     */
    constructor(opt?: CheckBoxOptions);
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label: ComponentContent): void;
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
     * Set the onclick function for checkbox
     * @param {CheckBoxClickFn} fn
     */
    setOnClickFn(fn: CheckBoxClickFn): void;
}
