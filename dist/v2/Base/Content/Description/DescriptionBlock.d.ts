import { Widget, WidgetOptions } from '../../Widget';
/**
 * DescriptionBlockBorder
 *
 * Note: Bootstrap 5 (AdminLTE 4) renamed the `border-right` utility to
 * `border-end`, so the v2 port uses the Bootstrap 5 class.
 */
export declare enum DescriptionBlockBorder {
    none = "",
    right = "border-end"
}
/**
 * DescriptionBlock options
 */
export type DescriptionBlockOptions = WidgetOptions & {
    border?: DescriptionBlockBorder;
    header?: string | JQuery;
    text?: string | JQuery;
};
/**
 * DescriptionBlock object
 */
export declare class DescriptionBlock extends Widget {
    /**
     * h5
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _h5: JQuery<HTMLHeadingElement>;
    /**
     * span
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _span: JQuery<HTMLSpanElement>;
    /**
     * Constructor
     * @param {DescriptionBlockOptions} opt
     */
    constructor(opt?: DescriptionBlockOptions);
    /**
     * setHeader
     * @param {string|JQuery} str
     */
    setHeader(str: string | JQuery): void;
    /**
     * setText
     * @param {string|JQuery} str
     */
    setText(str: string | JQuery): void;
    /**
     * Get text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getTextElement(): JQuery<HTMLSpanElement>;
}
