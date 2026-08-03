import {Widget, WidgetOptions} from '../../Widget';

/**
 * CircleColor
 */
export enum CircleColor {
    green = 'text-green',
    blue = 'text-blue',
    purple = 'text-purple',
    red = 'text-red',
    orange = 'text-orange',
    yellow = 'text-yellow',
    gray = 'text-gray'
}

/**
 * Circle options
 */
export type CircleOptions = WidgetOptions & {
    color?: CircleColor|string;
};

/**
 * Circle object
 */
export class Circle extends Widget {

    /**
     * Constructor
     * @param {CircleOptions} opt
     */
    public constructor(opt?: CircleOptions) {
        let options: CircleOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<i/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const classes: string[] = ['fas', 'fa-circle', 'fa-1x'];

        if (options.color !== undefined) {
            classes.push(options.color);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

}