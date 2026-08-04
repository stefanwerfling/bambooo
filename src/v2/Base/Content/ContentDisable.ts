import {Widget, WidgetOptions} from '../Widget';

/**
 * ContentDisable options
 */
export type ContentDisableOptions = WidgetOptions;

/**
 * ContentDisable (a dark overlay to disable content)
 */
export class ContentDisable extends Widget {

    /**
     * Constructor
     * @param {ContentDisableOptions} opt
     */
    public constructor(opt?: ContentDisableOptions) {
        let options: ContentDisableOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="overlay dark"></div>');

        super(options);
    }

}
