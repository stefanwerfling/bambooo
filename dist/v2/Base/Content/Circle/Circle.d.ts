import { Widget, WidgetOptions } from '../../Widget';
/**
 * CircleColor
 */
export declare enum CircleColor {
    green = "text-green",
    blue = "text-blue",
    purple = "text-purple",
    red = "text-red",
    orange = "text-orange",
    yellow = "text-yellow",
    gray = "text-gray"
}
/**
 * Circle options
 */
export type CircleOptions = WidgetOptions & {
    color?: CircleColor | string;
};
/**
 * Circle object
 */
export declare class Circle extends Widget {
    /**
     * Constructor
     * @param {CircleOptions} opt
     */
    constructor(opt?: CircleOptions);
}
