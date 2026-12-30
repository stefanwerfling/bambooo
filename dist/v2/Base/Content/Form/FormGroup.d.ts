import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * FormGroup options
 */
export type FormGroupOptions = WidgetOptions & {
    label?: ComponentContent;
    required?: boolean;
    help?: string;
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
     * required marker
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _required: JQuery<HTMLSpanElement> | null;
    /**
     * help text
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _help: JQuery<HTMLDivElement> | null;
    /**
     * error message
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _error: JQuery<HTMLDivElement> | null;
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
     * Show or hide the required marker (*) behind the label
     * @param {boolean} required
     */
    setRequired(required: boolean): void;
    /**
     * Is the required marker shown
     * @returns {boolean}
     */
    isRequired(): boolean;
    /**
     * Set a help text below the control (empty string removes it)
     * @param {string} help
     */
    setHelp(help: string): void;
    /**
     * Return the form controls of the group
     * @protected
     * @returns {JQuery}
     */
    protected _getControls(): JQuery;
    /**
     * Mark the group invalid and show the message (text, not HTML)
     * @param {string} message
     */
    setError(message: string): void;
    /**
     * Return the shown error message or null
     * @returns {string|null}
     */
    getError(): string | null;
    /**
     * Remove the error mark and message
     */
    clearError(): void;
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
