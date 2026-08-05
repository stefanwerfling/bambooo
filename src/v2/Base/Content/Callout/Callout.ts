import {Widget, WidgetOptions} from '../../Widget';

/**
 * CalloutType
 */
export enum CalloutType {
    warning = 'callout-warning',
    danger = 'callout-danger',
    info = 'callout-info',
    success = 'callout-success',
    default = ''
}

/**
 * Callout options
 */
export type CalloutOptions = WidgetOptions & {
    type?: CalloutType;
    title?: string;

    /**
     * content appended into the callout body
     * @member {JQuery|string}
     */
    body?: JQuery|string;
};

/**
 * Callout object
 */
export class Callout extends Widget {

    /**
     * Title element
     * @protected
     */
    protected _title: JQuery<HTMLHeadingElement>;

    /**
     * Body element
     * @protected
     */
    protected _body: JQuery<HTMLElement>;

    /**
     * Constructor
     * @param {CalloutOptions} opt
     */
    public constructor(opt?: CalloutOptions) {
        let options: CalloutOptions = {};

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

        const type = options.type ?? CalloutType.info;
        const classes: string[] = ['callout'];

        if (type !== CalloutType.default) {
            classes.push(type);
        }

        options.class = classes.concat(options.class);

        super(options);

        this._title = jQuery<HTMLHeadingElement>('<h5/>').appendTo(this._element);
        this._body = jQuery<HTMLElement>('<p/>').appendTo(this._element);

        if (options.title !== undefined) {
            this.setTitle(options.title);
        }

        if (options.body !== undefined) {
            this.addBody(options.body);
        }
    }

    /**
     * Set title
     * @param {string} title
     */
    public setTitle(title: string): void {
        this._title.empty().append(title);
    }

    /**
     * Add content to the body
     * @param {JQuery|string} value
     */
    public addBody(value: JQuery|string): void {
        this._body.append(value);
    }

    /**
     * Return the body element
     * @returns {JQuery<HTMLElement>}
     */
    public getBody(): JQuery<HTMLElement> {
        return this._body;
    }

}