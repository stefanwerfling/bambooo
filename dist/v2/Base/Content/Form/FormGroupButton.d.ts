import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * FormGroupButtonClickFn
 */
export type FormGroupButtonClickFn = () => void;
/**
 * FormGroupButton options
 */
export type FormGroupButtonOptions = WidgetOptions & {
    click?: FormGroupButtonClickFn;
    icon?: ComponentContent;
};
/**
 * FormGroupButton object
 */
export declare class FormGroupButton extends Widget {
    /**
     * clickable button element
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _button: JQuery<HTMLSpanElement>;
    /**
     * click function
     * @protected
     * @member {FormGroupButtonClickFn}
     */
    protected _click?: FormGroupButtonClickFn;
    /**
     * Constructor
     * @param {FormGroupButtonOptions} opt
     */
    constructor(opt?: FormGroupButtonOptions);
    /**
     * getButtonElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    getButtonElement(): JQuery<HTMLSpanElement>;
    /**
     * getIconElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    getIconElement(): JQuery<HTMLSpanElement>;
    /**
     * setOnClickFn
     * @param {FormGroupButtonClickFn} onClick
     */
    setOnClickFn(onClick: FormGroupButtonClickFn): void;
}
