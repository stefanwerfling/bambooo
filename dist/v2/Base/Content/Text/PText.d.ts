import { Widget, WidgetOptions } from '../../Widget';
import { TextAlignment } from './Text';
/**
 * PTextType
 */
export declare enum PTextType {
    success = "text-success",
    info = "text-info",
    primary = "text-primary",
    danger = "text-danger",
    warning = "text-warning",
    muted = "text-muted"
}
/**
 * PText options
 */
export type PTextOptions = WidgetOptions & {
    type?: PTextType;
    align?: TextAlignment;
};
/**
 * PText object
 */
export declare class PText extends Widget {
    /**
     * Constructor
     * @param {PTextOptions} opt
     */
    constructor(opt?: PTextOptions);
    /**
     * Add value
     * @param {Widget|JQuery|string} value
     */
    addValue(value: Widget | JQuery | string): void;
    /**
     * Add a text
     * @param {string} text
     */
    addText(text: string): void;
    /**
     * Add component
     * @param {Widget|JQuery} component
     */
    addComponent(component: Widget | JQuery): void;
}
