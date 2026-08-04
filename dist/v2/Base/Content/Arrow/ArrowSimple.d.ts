import { Widget, WidgetOptions } from '../../Widget';
/**
 * ArrowSimpleDirection
 */
export declare enum ArrowSimpleDirection {
    up = "up",
    down = "down",
    left = "left",
    right = "right"
}
/**
 * ArrowSimple options
 */
export type ArrowSimpleOptions = WidgetOptions & {
    direction: ArrowSimpleDirection;
    color: string;
    sizePx?: number;
};
/**
 * Arrow Simple (CSS triangle)
 */
export declare class ArrowSimple extends Widget {
    /**
     * Constructor
     * @param {ArrowSimpleOptions} opt
     */
    constructor(opt: ArrowSimpleOptions);
    /**
     * Set options
     * @param {ArrowSimpleDirection} direction
     * @param {string} color
     * @param {number} sizePx
     */
    setOptions(direction: ArrowSimpleDirection, color: string, sizePx?: number): void;
}
