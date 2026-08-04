import { Widget, WidgetOptions } from '../../Widget';
/**
 * CaretType
 */
export declare enum CaretType {
    up = "fa-caret-up",
    left = "fa-caret-left",
    down = "fa-caret-down"
}
/**
 * Caret options
 */
export type CaretOptions = WidgetOptions & {
    type?: CaretType;
};
/**
 * Caret object
 */
export declare class Caret extends Widget {
    /**
     * Constructor
     * @param {CaretOptions} opt
     */
    constructor(opt?: CaretOptions);
    /**
     * addValue
     * @param {JQuery|string} value
     */
    addValue(value: JQuery | string): void;
}
