import { ComponentContent } from '../../Component.js';
import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * ProgressGroup options
 */
export type ProgressGroupOptions = WidgetOptions & {
    /**
     * Left label.
     * @member {ComponentContent}
     */
    label?: ComponentContent;
    /**
     * Right-aligned value (e.g. '160/200').
     * @member {ComponentContent}
     */
    value?: ComponentContent;
    /**
     * Fill percentage (0-100).
     * @member {number}
     */
    percent?: number;
    /**
     * Bar color class (e.g. 'text-bg-primary'). Default: 'text-bg-primary'.
     * @member {string}
     */
    color?: string;
    /**
     * Progress size class (e.g. 'progress-sm'). Default: 'progress-sm'.
     * @member {string}
     */
    size?: string;
};
/**
 * ProgressGroup — an AdminLTE labelled progress row: a label + a right-aligned
 * value above a slim progress bar.
 */
export declare class ProgressGroup extends Widget {
    /**
     * label span
     * @protected
     * @member {JQuery}
     */
    protected _label: JQuery;
    /**
     * value span
     * @protected
     * @member {JQuery}
     */
    protected _value: JQuery;
    /**
     * progress bar
     * @protected
     * @member {JQuery}
     */
    protected _bar: JQuery;
    /**
     * Constructor
     * @param {ProgressGroupOptions} opt
     */
    constructor(opt?: ProgressGroupOptions);
    /**
     * Set the left label.
     * @param {ComponentContent} label
     */
    setLabel(label: ComponentContent): void;
    /**
     * Set the right-aligned value.
     * @param {ComponentContent} value
     */
    setValue(value: ComponentContent): void;
    /**
     * Set the fill percentage (clamped to 0-100).
     * @param {number} percent
     */
    setPercent(percent: number): void;
}
