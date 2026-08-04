import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * DescriptionBlockBorder
 *
 * Note: Bootstrap 5 (AdminLTE 4) renamed the `border-right` utility to
 * `border-end`, so the v2 port uses the Bootstrap 5 class.
 */
export enum DescriptionBlockBorder {
    none = '',
    right = 'border-end'
}

/**
 * DescriptionBlock options
 */
export type DescriptionBlockOptions = WidgetOptions & {
    border?: DescriptionBlockBorder;
    header?: ComponentContent;
    text?: ComponentContent;
};

/**
 * DescriptionBlock object
 */
export class DescriptionBlock extends Widget {

    /**
     * h5
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _h5: JQuery<HTMLHeadingElement>;

    /**
     * span
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _span: JQuery<HTMLSpanElement>;

    /**
     * Constructor
     * @param {DescriptionBlockOptions} opt
     */
    public constructor(opt?: DescriptionBlockOptions) {
        let options: DescriptionBlockOptions = {};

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

        const border = options.border ?? DescriptionBlockBorder.right;
        const classes: string[] = ['description-block'];

        if (border !== DescriptionBlockBorder.none) {
            classes.push(border);
        }

        options.class = classes.concat(options.class);

        super(options);

        this._h5 = jQuery<HTMLHeadingElement>('<h5 class="description-header" />').appendTo(this._element);
        this._span = jQuery<HTMLSpanElement>('<span class="description-text" />').appendTo(this._element);

        if (options.header !== undefined) {
            this.setHeader(options.header);
        }

        if (options.text !== undefined) {
            this.setText(options.text);
        }
    }

    /**
     * setHeader
     * @param {string|JQuery} str
     */
    public setHeader(str: ComponentContent): void {
        Component.appendContentTo(this._h5.empty(), str);
    }

    /**
     * setText
     * @param {string|JQuery} str
     */
    public setText(str: ComponentContent): void {
        Component.appendContentTo(this._span.empty(), str);
    }

    /**
     * Get text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    public getTextElement(): JQuery<HTMLSpanElement> {
        return this._span;
    }

}
