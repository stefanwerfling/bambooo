import {Widget, WidgetOptions} from '../../Widget';

/**
 * SmallBoxBg
 */
export enum SmallBoxBg {
    info = 'bg-info',
    success = 'bg-success',
    warning = 'bg-warning',
    danger = 'bg-danger'
}

/**
 * SmallBox options
 */
export type SmallBoxOptions = WidgetOptions & {
    bg?: SmallBoxBg;

    /**
     * h3 text
     * @member {string}
     */
    h3Text?: string;

    /**
     * h3 sup text
     * @member {string}
     */
    h3Sup?: string;

    /**
     * paragraph text
     * @member {string}
     */
    text?: string;

    /**
     * footer link text
     * @member {string}
     */
    footTextLink?: string;

    /**
     * icon class
     * @member {string}
     */
    icon?: string;
};

/**
 * SmallBox object
 */
export class SmallBox extends Widget {

    /**
     * Small box background
     * @protected
     * @member {SmallBoxBg|null}
     */
    protected _bg: SmallBoxBg|null = null;

    /**
     * Inner element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _innerElement: JQuery<HTMLDivElement>;

    /**
     * Icon element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _iconElement: JQuery<HTMLDivElement>;

    /**
     * Footer element
     * @protected
     * @member {JQuery<HTMLAnchorElement>}
     */
    protected _footerElement: JQuery<HTMLAnchorElement>;

    /**
     * h3 element
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _h3Element: JQuery<HTMLHeadingElement>;

    /**
     * p element
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    protected _pElement: JQuery<HTMLElement>;

    /**
     * Constructor
     * @param {SmallBoxOptions} opt
     */
    public constructor(opt?: SmallBoxOptions) {
        let options: SmallBoxOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="small-box" />');

        super(options);

        this.setBoxBg(options.bg ?? SmallBoxBg.info);

        this._innerElement = jQuery<HTMLDivElement>('<div class="inner" />').appendTo(this._element);
        this._h3Element = jQuery<HTMLHeadingElement>('<h3 />').appendTo(this._innerElement);
        this._pElement = jQuery<HTMLElement>('<p />').appendTo(this._innerElement);
        this._iconElement = jQuery<HTMLDivElement>('<div class="icon" />').appendTo(this._element);
        this._footerElement = jQuery<HTMLAnchorElement>('<a href="#" class="small-box-footer"/>').appendTo(this._element);

        if (options.h3Text !== undefined) {
            this.setH3Text(options.h3Text);
        }

        if (options.h3Sup !== undefined) {
            this.setH3Sup(options.h3Sup);
        }

        if (options.text !== undefined) {
            this.setText(options.text);
        }

        if (options.footTextLink !== undefined) {
            this.setFootTextLink(options.footTextLink);
        }

        if (options.icon !== undefined) {
            this.setIcon(options.icon);
        }
    }

    /**
     * Set box background
     * @param {SmallBoxBg} bg
     */
    public setBoxBg(bg: SmallBoxBg): void {
        this._bg = bg;
        this._element.removeClass().addClass(`small-box ${bg}`);
    }

    /**
     * Get box background
     * @returns {SmallBoxBg}
     */
    public getBoxBg(): SmallBoxBg {
        return this._bg!;
    }

    /**
     * Set H3 text
     * @param {string} text
     */
    public setH3Text(text: string): void {
        this._h3Element.empty().append(text);
    }

    /**
     * Set H3 sup
     * @param {string} text
     */
    public setH3Sup(text: string): void {
        jQuery(`<sup style="font-size: 20px">${text}</sup>`).appendTo(this._h3Element);
    }

    /**
     * Set text
     * @param {string} text
     */
    public setText(text: string): void {
        this._pElement.empty().append(text);
    }

    /**
     * Set foot text link
     * @param {string} text
     */
    public setFootTextLink(text: string): void {
        this._footerElement.empty().append(`${text} <i class="fas fa-arrow-circle-right"></i>`);
    }

    /**
     * Set icon
     * @param {string} iconClass
     */
    public setIcon(iconClass: string): void {
        this._iconElement.empty().append(jQuery(`<i class="ion ${iconClass}" />`));
    }

}
