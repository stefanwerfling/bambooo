import { Widget, WidgetOptions } from '../../Widget';
/**
 * ButtonShowMore options
 */
export type ButtonShowMoreOptions = WidgetOptions & {
    showContent?: string | JQuery;
    hideContent?: string | JQuery;
};
/**
 * ButtonShowMore object
 */
export declare class ButtonShowMore extends Widget {
    /**
     * Constructor
     * @param {ButtonShowMoreOptions} opt
     */
    constructor(opt?: ButtonShowMoreOptions);
}
