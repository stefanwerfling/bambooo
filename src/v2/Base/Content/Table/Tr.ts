import {Widget, WidgetOptions} from '../../Widget';

/**
 * Tr options
 */
export type TrOptions = WidgetOptions;

/**
 * Tr object
 */
export class Tr extends Widget {

    /**
     * Constructor
     * @param {TrOptions} opt
     */
    public constructor(opt?: TrOptions) {
        let options: TrOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLTableRowElement>('<tr />');

        super(options);
    }

}
