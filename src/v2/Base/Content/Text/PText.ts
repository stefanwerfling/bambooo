import {Widget, WidgetOptions} from '../../Widget';
import {TextAlignment} from './Text';

/**
 * PTextType
 */
export enum PTextType {
    success = 'text-success',
    info = 'text-info',
    primary = 'text-primary',
    danger = 'text-danger',
    warning = 'text-warning',
    muted = 'text-muted'
}

/**
 * PText options
 */
export type PTextOptions = WidgetOptions & {
    type?: PTextType;
    align?: TextAlignment;
};

/**
 * PText object
 */
export class PText extends Widget {

    /**
     * Constructor
     * @param {PTextOptions} opt
     */
    public constructor(opt?: PTextOptions) {
        let options: PTextOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<p/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const type = options.type ?? PTextType.muted;
        const align = options.align ?? TextAlignment.none;
        const classes: string[] = [type];

        if (align !== TextAlignment.none) {
            classes.push(align);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

    /**
     * Add value
     * @param {Widget|JQuery|string} value
     */
    public addValue(value: Widget|JQuery|string): void {
        if (typeof value === 'string') {
            this.addText(value);
        } else {
            this.addComponent(value);
        }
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
     * @param {Widget|JQuery} component
     */
    public addComponent(component: Widget|JQuery): void {
        this.append(component);
    }

}