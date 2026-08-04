import { Widget, WidgetOptions } from '../../Widget';
/**
 * TooltipInfo options
 */
export type TooltipInfoOptions = WidgetOptions & {
    text?: string;
};
/**
 * TooltipInfo (info icon with a tooltip)
 */
export declare class TooltipInfo extends Widget {
    /**
     * Constructor
     * @param {TooltipInfoOptions} opt
     */
    constructor(opt?: TooltipInfoOptions);
    /**
     * setTooltipText
     * @param {string} tooltipText
     */
    setTooltipText(tooltipText: string): void;
}
