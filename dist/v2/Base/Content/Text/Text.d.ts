import { Widget, WidgetOptions } from '../../Widget';
/**
 * TextAlignment
 */
export declare enum TextAlignment {
    none = "",
    center = "text-center"
}
/**
 * Text options
 */
export type TextOptions = WidgetOptions & {
    align?: TextAlignment;
};
/**
 * Text object
 */
export declare class Text extends Widget {
    /**
     * Constructor
     * @param {TextOptions} opt
     */
    constructor(opt?: TextOptions);
}
