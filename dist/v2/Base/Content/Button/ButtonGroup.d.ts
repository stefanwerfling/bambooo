import { Widget, WidgetOptions } from '../../Widget';
/**
 * ButtonGroup options
 */
export type ButtonGroupOptions = WidgetOptions & {
    addClass?: string;
};
/**
 * ButtonGroup object
 */
export declare class ButtonGroup extends Widget {
    /**
     * Constructor
     * @param {ButtonGroupOptions} opt
     */
    constructor(opt?: ButtonGroupOptions);
}
