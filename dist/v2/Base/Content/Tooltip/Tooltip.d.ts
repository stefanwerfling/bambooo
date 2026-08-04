import { Widget, WidgetOptions } from '../../Widget';
/**
 * Tooltip options
 */
export type TooltipOptions = WidgetOptions & {
    text?: string;
};
/**
 * Tooltip
 * read more https://getbootstrap.com/docs/5.3/components/tooltips/
 */
export declare class Tooltip extends Widget {
    /**
     * Constructor
     * @param {TooltipOptions} opt
     */
    constructor(opt?: TooltipOptions);
    /**
     * setTooltipText
     * @param {string} tooltipText
     */
    setTooltipText(tooltipText: string): void;
    /**
     * init - initialize all tooltips on the page (Bootstrap 5)
     */
    static init(): void;
}
