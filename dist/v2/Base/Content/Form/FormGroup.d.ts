import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * FormGroup options
 */
export type FormGroupOptions = WidgetOptions & {
    label?: ComponentContent;
};
/**
 * FormGroup object
 */
export declare class FormGroup extends Widget {
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    protected _label: JQuery<HTMLLabelElement> | null;
    /**
     * Constructor
     * @param {FormGroupOptions} opt
     */
    constructor(opt?: FormGroupOptions);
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
     * Clear the elements from the group
     */
    clear(): void;
}
