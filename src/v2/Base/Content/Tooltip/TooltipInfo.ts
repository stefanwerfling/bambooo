import {Widget, WidgetOptions} from '../../Widget';

/**
 * TooltipInfo options
 */
export type TooltipInfoOptions = WidgetOptions & {
    text?: string;
};

/**
 * TooltipInfo (info icon with a tooltip)
 */
export class TooltipInfo extends Widget {

    /**
     * Constructor
     * @param {TooltipInfoOptions} opt
     */
    public constructor(opt?: TooltipInfoOptions) {
        let options: TooltipInfoOptions = {};

        if (opt) {
            options = opt;
        }

        // Bootstrap 5 uses the data-bs-* namespace.
        options.element = jQuery<HTMLElement>('<i class="fa fa-info-circle text-blue" data-bs-toggle="tooltip" data-bs-html="true"></i>');

        super(options);

        if (options.text !== undefined) {
            this.setTooltipText(options.text);
        }
    }

    /**
     * setTooltipText
     * @param {string} tooltipText
     */
    public setTooltipText(tooltipText: string): void {
        this._element.attr('title', tooltipText);
        this._element.attr('data-bs-title', tooltipText);
    }

}
