import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Radio options
 */
export type RadioOptions = WidgetOptions & {
    radioName: string;
    radioValue: string;
    label?: ComponentContent;
    checked?: boolean;
    readOnly?: boolean;
};
/**
 * Radio object
 */
export declare class Radio extends Widget implements IReadOnly {
    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _inputRadio: JQuery<HTMLInputElement>;
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    protected _label: JQuery<HTMLLabelElement> | null;
    /**
     * Constructor
     * @param {RadioOptions} opt
     */
    constructor(opt: RadioOptions);
    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    protected _getLabel(): JQuery<HTMLLabelElement>;
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label: ComponentContent): void;
    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    getLabelElement(): JQuery<HTMLLabelElement>;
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
