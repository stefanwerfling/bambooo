import { Component } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Th options
 */
export type ThOptions = WidgetOptions & {
    value?: Component | JQuery | string;
    width?: string;
};
/**
 * Th object
 */
export declare class Th extends Widget {
    /**
     * Constructor
     * @param {ThOptions} opt
     */
    constructor(opt?: ThOptions);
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
