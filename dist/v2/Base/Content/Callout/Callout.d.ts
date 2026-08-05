import { Widget, WidgetOptions } from '../../Widget';
/**
 * CalloutType
 */
export declare enum CalloutType {
    warning = "callout-warning",
    danger = "callout-danger",
    info = "callout-info",
    success = "callout-success",
    default = ""
}
/**
 * Callout options
 */
export type CalloutOptions = WidgetOptions & {
    type?: CalloutType;
    title?: string;
    /**
     * content appended into the callout body
     * @member {JQuery|string}
     */
    body?: JQuery | string;
};
/**
 * Callout object
 */
export declare class Callout extends Widget {
    /**
     * Title element
     * @protected
     */
    protected _title: JQuery<HTMLHeadingElement>;
    /**
     * Body element
     * @protected
     */
    protected _body: JQuery<HTMLElement>;
    /**
     * Constructor
     * @param {CalloutOptions} opt
     */
    constructor(opt?: CalloutOptions);
    /**
     * Set title
     * @param {string} title
     */
    setTitle(title: string): void;
    /**
     * Add content to the body
     * @param {JQuery|string} value
     */
    addBody(value: JQuery | string): void;
    /**
     * Return the body element
     * @returns {JQuery<HTMLElement>}
     */
    getBody(): JQuery<HTMLElement>;
}
