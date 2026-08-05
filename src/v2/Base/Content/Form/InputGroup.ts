import {Widget, WidgetOptions} from '../../Widget';

/**
 * InputGroup options
 */
export type InputGroupOptions = WidgetOptions;

/**
 * InputGroup — a simple Bootstrap `.input-group` container.
 */
export class InputGroup extends Widget {

    /**
     * Constructor
     * @param {InputGroupOptions} opt
     */
    public constructor(opt?: InputGroupOptions) {
        let options: InputGroupOptions = {};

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

        options.class = ['input-group'].concat(options.class);

        super(options);
    }

}
