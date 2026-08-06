"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressGroup = void 0;
const Component_js_1 = require("../../Component.js");
const Widget_js_1 = require("../../Widget.js");
/**
 * ProgressGroup — an AdminLTE labelled progress row: a label + a right-aligned
 * value above a slim progress bar.
 */
class ProgressGroup extends Widget_js_1.Widget {
    /**
     * label span
     * @protected
     * @member {JQuery}
     */
    _label;
    /**
     * value span
     * @protected
     * @member {JQuery}
     */
    _value;
    /**
     * progress bar
     * @protected
     * @member {JQuery}
     */
    _bar;
    /**
     * Constructor
     * @param {ProgressGroupOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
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
    setLabel(label) {
        Component_js_1.Component.appendContentTo(this._label.empty(), label);
    }
    /**
     * Set the right-aligned value.
     * @param {ComponentContent} value
     */
    setValue(value) {
        Component_js_1.Component.appendContentTo(this._value.empty(), value);
    }
    /**
     * Set the fill percentage (clamped to 0-100).
     * @param {number} percent
     */
    setPercent(percent) {
        const clamped = Math.max(0, Math.min(100, percent));
        this._bar.css('width', `${clamped}%`);
        this._bar.attr('aria-valuenow', clamped);
    }
}
exports.ProgressGroup = ProgressGroup;
