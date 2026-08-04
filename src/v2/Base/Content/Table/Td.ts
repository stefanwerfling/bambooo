import {Component} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Td options
 */
export type TdOptions = WidgetOptions & {
    value?: Component|JQuery|string;
    colspan?: number;
};

/**
 * Td object
 */
export class Td extends Widget {

    /**
     * Constructor
     * @param {TdOptions} opt
     */
    public constructor(opt?: TdOptions) {
        let options: TdOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLTableCellElement>('<td/>');

        super(options);

        if (options.colspan) {
            this._element.attr('colspan', `${options.colspan}`);
        }

        if (options.value !== undefined) {
            this.addValue(options.value);
        }
    }

    /**
     * Add a value
     * @param {Component|JQuery|string} avalue
     */
    public addValue(avalue: Component|JQuery|string): void {
        this.append(avalue);
    }

    /**
     * Add a text
     * @param {string} text
     */
    public addText(text: string): void {
        this._element.append(text);
    }

    /**
     * Add component
     * @param {Component|JQuery} component
     */
    public addComponent(component: Component|JQuery): void {
        this.append(component);
    }

}
