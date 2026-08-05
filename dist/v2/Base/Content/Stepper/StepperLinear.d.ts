import Stepper from 'bs-stepper';
import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Event step event (action by next/prev to step)
 */
export type StepperLinearStepEventFn = (indexStep: number) => void;
/**
 * StepperLinear options
 */
export type StepperLinearOptions = WidgetOptions & {
    /**
     * steps added to the stepper
     * @member {{label: string|JQuery; content?: ComponentContent|ComponentContent[]}[]}
     */
    steps?: {
        label: string | JQuery;
        content?: ComponentContent | ComponentContent[];
    }[];
    /**
     * step event (action by next/prev to step)
     * @member {StepperLinearStepEventFn}
     */
    stepEvent?: StepperLinearStepEventFn;
    /**
     * automatically load (init) the stepper after construction
     * @member {boolean}
     */
    autoLoad?: boolean;
};
/**
 * Stepper linear
 */
export declare class StepperLinear extends Widget {
    /**
     * Header
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _header: JQuery<HTMLDivElement>;
    /**
     * Content
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _content: JQuery<HTMLDivElement>;
    /**
     * Stepper
     * @protected
     * @member {Stepper|null}
     */
    protected _stepper: Stepper | null;
    /**
     * Constructor
     * @param {StepperLinearOptions} opt
     */
    constructor(opt?: StepperLinearOptions);
    /**
     * Add a step
     * @param {string|JQuery} label
     * @param {number} stepNumber
     * @returns {JQuery<HTMLDivElement>}
     */
    addStep(label: string | JQuery, stepNumber: number): JQuery<HTMLDivElement>;
    /**
     * load
     */
    load(): void;
    /**
     * Next step
     */
    next(): void;
    /**
     * Previous step
     */
    previous(): void;
    /**
     * Step to number
     * @param {number} stepNumber
     */
    stepTo(stepNumber: number): void;
    /**
     * Set the step event
     * @param {StepperLinearStepEventFn} event
     */
    setStepEvent(event: StepperLinearStepEventFn): void;
}
