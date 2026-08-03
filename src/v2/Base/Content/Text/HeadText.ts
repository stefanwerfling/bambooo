import {Widget, WidgetOptions} from '../../Widget';

/**
 * HeadText options
 */
export type HeadTextOptions = WidgetOptions & {
    hnum?: number;
    title?: string|JQuery;
};

/**
 * HeadText object (H head element)
 */
export class HeadText extends Widget {

    /**
     * Constructor
     * @param {HeadTextOptions} opt
     */
    public constructor(opt?: HeadTextOptions) {
        let options: HeadTextOptions = {};

        if (opt) {
            options = opt;
        }

        const hnum = options.hnum ?? 1;

        options.element = jQuery(`<h${hnum}/>`);

        super(options);

        if (options.title !== undefined) {
            this.setTitle(options.title);
        }
    }

    /**
     * Set title
     * @param {string|JQuery} title
     */
    public setTitle(title: string|JQuery): void {
        this._element.empty().append(title);
    }

}