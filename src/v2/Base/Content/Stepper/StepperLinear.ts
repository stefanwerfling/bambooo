import Stepper from 'bs-stepper';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Event step event (action by next/prev to step)
 */
export type StepperLinearStepEventFn = (indexStep: number) => void;

/**
 * StepperLinear options
 */
export type StepperLinearOptions = WidgetOptions;

/**
 * Stepper linear
 */
export class StepperLinear extends Widget {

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
    protected _stepper: Stepper|null = null;

    /**
     * Constructor
     * @param {StepperLinearOptions} opt
     */
    public constructor(opt?: StepperLinearOptions) {
        let options: StepperLinearOptions = {};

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

        options.class = ['bs-stepper', 'linear'].concat(options.class);

        super(options);

        this._header = jQuery<HTMLDivElement>('<div class="bs-stepper-header" role="tablist" />').appendTo(this._element);
        this._content = jQuery<HTMLDivElement>('<div class="bs-stepper-content" />').appendTo(this._element);
    }

    /**
     * Add a step
     * @param {string|JQuery} label
     * @param {number} stepNumber
     * @returns {JQuery<HTMLDivElement>}
     */
    public addStep(label: string|JQuery, stepNumber: number): JQuery<HTMLDivElement> {
        const unid = this._uniqId();
        const id = `step-${unid}`;
        const idTrigger = `${id}-trigger`;

        if (this._header.children().length > 0) {
            this._header.append('<div class="line"></div>');
        }

        const stepHead = jQuery<HTMLDivElement>(`<div class="step" data-target="#${id}" />`).appendTo(this._header);
        const stepBtn = jQuery<HTMLButtonElement>(`<button type="button" class="step-trigger" role="tab" aria-controls="${id}" id="${idTrigger}" />`).appendTo(stepHead);

        jQuery(`<span class="bs-stepper-circle">${stepNumber}</span>`).appendTo(stepBtn);
        jQuery<HTMLSpanElement>('<span class="bs-stepper-label" />').append(label).appendTo(stepBtn);

        const content = jQuery<HTMLDivElement>(`<div id="${id}" class="content" role="tabpanel" aria-labelledby="${idTrigger}" />`);
        content.appendTo(this._content);

        return content;
    }

    /**
     * load
     */
    public load(): void {
        this._stepper = new Stepper(this._element[0]);
    }

    /**
     * Next step
     */
    public next(): void {
        if (this._stepper) {
            this._stepper.next();
        }
    }

    /**
     * Previous step
     */
    public previous(): void {
        if (this._stepper) {
            this._stepper.previous();
        }
    }

    /**
     * Step to number
     * @param {number} stepNumber
     */
    public stepTo(stepNumber: number): void {
        if (this._stepper) {
            this._stepper.to(stepNumber);
        }
    }

    /**
     * Set the step event
     * @param {StepperLinearStepEventFn} event
     */
    public setStepEvent(event: StepperLinearStepEventFn): void {
        this._element[0].addEventListener('show.bs-stepper', (tevent: Event): void => {
            const detail = (tevent as CustomEvent).detail;

            if (detail && typeof detail.indexStep === 'number') {
                event(detail.indexStep);
            }
        });
    }

}
