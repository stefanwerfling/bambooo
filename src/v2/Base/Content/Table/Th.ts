import {Component} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Th options
 */
export type ThOptions = WidgetOptions & {
    value?: Component|JQuery|string;
    width?: string;
};

/**
 * Th object
 */
export class Th extends Widget {

    /**
     * Constructor
     * @param {ThOptions} opt
     */
    public constructor(opt?: ThOptions) {
        let options: ThOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLTableCellElement>('<th/>');

        super(options);

        if (options.width) {
            this._element.css({
                width: options.width
            });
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
