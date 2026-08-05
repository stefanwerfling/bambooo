"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StepperLinear = void 0;
const bs_stepper_1 = __importDefault(require("bs-stepper"));
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Stepper linear
 */
class StepperLinear extends Widget_1.Widget {
    /**
     * Header
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _header;
    /**
     * Content
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _content;
    /**
     * Stepper
     * @protected
     * @member {Stepper|null}
     */
    _stepper = null;
    /**
     * Constructor
     * @param {StepperLinearOptions} opt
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
        options.class = ['bs-stepper', 'linear'].concat(options.class);
        super(options);
        this._header = jQuery('<div class="bs-stepper-header" role="tablist" />').appendTo(this._element);
        this._content = jQuery('<div class="bs-stepper-content" />').appendTo(this._element);
        if (options.steps !== undefined) {
            let stepNumber = 1;
            for (const step of options.steps) {
                const content = this.addStep(step.label, stepNumber);
                if (step.content !== undefined) {
                    Component_1.Component.appendContentTo(content, step.content);
                }
                stepNumber++;
            }
        }
        if (options.stepEvent !== undefined) {
            this.setStepEvent(options.stepEvent);
        }
        if (options.autoLoad) {
            this.load();
        }
    }
    /**
     * Add a step
     * @param {string|JQuery} label
     * @param {number} stepNumber
     * @returns {JQuery<HTMLDivElement>}
     */
    addStep(label, stepNumber) {
        const unid = this._uniqId();
        const id = `step-${unid}`;
        const idTrigger = `${id}-trigger`;
        if (this._header.children().length > 0) {
            this._header.append('<div class="line"></div>');
        }
        const stepHead = jQuery(`<div class="step" data-target="#${id}" />`).appendTo(this._header);
        const stepBtn = jQuery(`<button type="button" class="step-trigger" role="tab" aria-controls="${id}" id="${idTrigger}" />`).appendTo(stepHead);
        jQuery(`<span class="bs-stepper-circle">${stepNumber}</span>`).appendTo(stepBtn);
        jQuery('<span class="bs-stepper-label" />').append(label).appendTo(stepBtn);
        const content = jQuery(`<div id="${id}" class="content" role="tabpanel" aria-labelledby="${idTrigger}" />`);
        content.appendTo(this._content);
        return content;
    }
    /**
     * load
     */
    load() {
        this._stepper = new bs_stepper_1.default(this._element[0]);
    }
    /**
     * Next step
     */
    next() {
        if (this._stepper) {
            this._stepper.next();
        }
    }
    /**
     * Previous step
     */
    previous() {
        if (this._stepper) {
            this._stepper.previous();
        }
    }
    /**
     * Step to number
     * @param {number} stepNumber
     */
    stepTo(stepNumber) {
        if (this._stepper) {
            this._stepper.to(stepNumber);
        }
    }
    /**
     * Set the step event
     * @param {StepperLinearStepEventFn} event
     */
    setStepEvent(event) {
        this._element[0].addEventListener('show.bs-stepper', (tevent) => {
            const detail = tevent.detail;
            if (detail && typeof detail.indexStep === 'number') {
                event(detail.indexStep);
            }
        });
    }
}
exports.StepperLinear = StepperLinear;
