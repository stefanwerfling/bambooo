import {Widget, WidgetOptions} from '../../Widget';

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
export class Tooltip extends Widget {

    /**
     * Constructor
     * @param {TooltipOptions} opt
     */
    public constructor(opt?: TooltipOptions) {
        let options: TooltipOptions = {};

        if (opt) {
            options = opt;
        }

        // Bootstrap 5 uses the data-bs-* namespace.
        options.element = jQuery<HTMLDivElement>('<div class="d-inline-block" tabindex="0" data-bs-toggle="tooltip" title=""/>');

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

    /**
     * init - initialize all tooltips on the page (Bootstrap 5)
     */
    public static init(): void {
        const bs = (window as unknown as {bootstrap?: {Tooltip?: {getOrCreateInstance: (el: Element) => unknown}}}).bootstrap;

        if (bs?.Tooltip) {
            document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el): void => {
                bs.Tooltip!.getOrCreateInstance(el);
            });
        }
    }

}
