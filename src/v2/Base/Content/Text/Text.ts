import {Widget, WidgetOptions} from '../../Widget';

/**
 * TextAlignment
 */
export enum TextAlignment {
    none = '',
    center = 'text-center'
}

/**
 * Text options
 */
export type TextOptions = WidgetOptions & {
    align?: TextAlignment;
};

/**
 * Text object
 */
export class Text extends Widget {

    /**
     * Constructor
     * @param {TextOptions} opt
     */
    public constructor(opt?: TextOptions) {
        let options: TextOptions = {};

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

        const align = options.align ?? TextAlignment.none;
        const classes: string[] = [];

        if (align !== TextAlignment.none) {
            classes.push(align);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

}