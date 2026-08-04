import {Widget, WidgetOptions} from '../../Widget';

/**
 * Form options
 */
export type FormOptions = WidgetOptions;

/**
 * Form object
 */
export class Form extends Widget {

    /**
     * Constructor
     * @param {FormOptions} opt
     */
    public constructor(opt?: FormOptions) {
        let options: FormOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLFormElement>('<form></form>');

        super(options);
    }

}
