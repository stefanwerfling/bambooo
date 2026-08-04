import { Widget, WidgetOptions } from '../../Widget';
/**
 * StrongText options
 */
export type StrongTextOptions = WidgetOptions & {
    text?: string | JQuery;
};
/**
 * StrongText object
 */
export declare class StrongText extends Widget {
    /**
     * Constructor
     * @param {StrongTextOptions} opt
     */
    constructor(opt?: StrongTextOptions);
    /**
     * Add text
     * @param {string|JQuery} text
     */
    addText(text: string | JQuery): void;
}
