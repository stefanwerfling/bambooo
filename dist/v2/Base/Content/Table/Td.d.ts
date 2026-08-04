import { Component } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Td options
 */
export type TdOptions = WidgetOptions & {
    value?: Component | JQuery | string;
    colspan?: number;
};
/**
 * Td object
 */
export declare class Td extends Widget {
    /**
     * Constructor
     * @param {TdOptions} opt
     */
    constructor(opt?: TdOptions);
    /**
     * Add a value
     * @param {Component|JQuery|string} avalue
     */
    addValue(avalue: Component | JQuery | string): void;
    /**
     * Add a text
     * @param {string} text
     */
    addText(text: string): void;
    /**
     * Add component
     * @param {Component|JQuery} component
     */
    addComponent(component: Component | JQuery): void;
}
