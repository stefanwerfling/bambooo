import {Widget, WidgetOptions} from '../../Widget';

/**
 * ButtonGroup options
 */
export type ButtonGroupOptions = WidgetOptions & {
    addClass?: string;
};

/**
 * ButtonGroup object
 */
export class ButtonGroup extends Widget {

    /**
     * Constructor
     * @param {ButtonGroupOptions} opt
     */
    public constructor(opt?: ButtonGroupOptions) {
        let options: ButtonGroupOptions = {};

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

        const classes: string[] = ['btn-group'];

        if (options.addClass) {
            classes.push(options.addClass);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

}
