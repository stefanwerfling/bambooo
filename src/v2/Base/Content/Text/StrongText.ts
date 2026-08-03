import {Widget, WidgetOptions} from '../../Widget';

/**
 * StrongText options
 */
export type StrongTextOptions = WidgetOptions & {
    text?: string|JQuery;
};

/**
 * StrongText object
 */
export class StrongText extends Widget {

    /**
     * Constructor
     * @param {StrongTextOptions} opt
     */
    public constructor(opt?: StrongTextOptions) {
        let options: StrongTextOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<strong/>');

        super(options);

        if (options.text !== undefined) {
            this.addText(options.text);
        }
    }

    /**
     * Add text
     * @param {string|JQuery} text
     */
    public addText(text: string|JQuery): void {
        this._element.append(text);
    }

}