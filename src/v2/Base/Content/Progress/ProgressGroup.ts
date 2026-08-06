import {Component, ComponentContent} from '../../Component.js';
import {Widget, WidgetOptions} from '../../Widget.js';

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
export class ProgressGroup extends Widget {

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
    public constructor(opt?: ProgressGroupOptions) {
        let options: ProgressGroupOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['progress-group'].concat(options.class);

        super(options);

        const color = options.color ?? 'text-bg-primary';
        const size = options.size ?? 'progress-sm';

        this._label = jQuery('<span class="progress-text"/>').appendTo(this._element);
        this._value = jQuery('<span class="float-end"/>').appendTo(this._element);

        const progress = jQuery(`<div class="progress ${size}"/>`).appendTo(this._element);
        this._bar = jQuery(`<div class="progress-bar ${color}" role="progressbar" style="width: 0%"/>`).appendTo(progress);

        if (options.label !== undefined) {
            this.setLabel(options.label);
        }

        if (options.value !== undefined) {
            this.setValue(options.value);
        }

        if (options.percent !== undefined) {
            this.setPercent(options.percent);
        }
    }

    /**
     * Set the left label.
     * @param {ComponentContent} label
     */
    public setLabel(label: ComponentContent): void {
        Component.appendContentTo(this._label.empty(), label);
    }

    /**
     * Set the right-aligned value.
     * @param {ComponentContent} value
     */
    public setValue(value: ComponentContent): void {
        Component.appendContentTo(this._value.empty(), value);
    }

    /**
     * Set the fill percentage (clamped to 0-100).
     * @param {number} percent
     */
    public setPercent(percent: number): void {
        const clamped = Math.max(0, Math.min(100, percent));
        this._bar.css('width', `${clamped}%`);
        this._bar.attr('aria-valuenow', clamped);
    }

}
