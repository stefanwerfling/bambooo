import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';
import {Icon, IconFa} from '../Icon/Icon';

/**
 * InfoBoxBg
 */
export enum InfoBoxBg {
    none = '',
    light = 'bg-light',
    success = 'bg-success',
    warning = 'bg-warning',
    info = 'bg-info'
}

/**
 * InfoBoxMb
 */
export enum InfoBoxMb {
    none = '',
    mb3 = 'mb-3'
}

/**
 * InfoBox options
 */
export type InfoBoxOptions = WidgetOptions & {
    bg?: InfoBoxBg;
    mb?: InfoBoxMb;

    /**
     * info box icon
     * @member {IconFa}
     */
    icon?: IconFa;

    /**
     * info box icon background
     * @member {InfoBoxBg}
     */
    iconBg?: InfoBoxBg;

    /**
     * info box text content
     * @member {ComponentContent}
     */
    text?: ComponentContent;

    /**
     * info box number content
     * @member {ComponentContent}
     */
    number?: ComponentContent;
};

/**
 * InfoBox object
 */
export class InfoBox extends Widget {

    /**
     * infobox content element
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _contentElement: JQuery<HTMLDivElement>|null = null;

    /**
     * infobox text element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _textElement: JQuery<HTMLSpanElement>|null = null;

    /**
     * infobox number element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _numberElement: JQuery<HTMLSpanElement>|null = null;

    /**
     * Constructor
     * @param {InfoBoxOptions} opt
     */
    public constructor(opt?: InfoBoxOptions) {
        let options: InfoBoxOptions = {};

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

        const bg = options.bg ?? InfoBoxBg.light;
        const mb = options.mb ?? InfoBoxMb.none;
        const classes: string[] = ['info-box'];

        for (const value of [bg, mb]) {
            if (value !== '') {
                classes.push(value);
            }
        }

        options.class = classes.concat(options.class);

        super(options);

        if (options.icon !== undefined) {
            this.setIcon(options.icon, options.iconBg ?? InfoBoxBg.none);
        }

        if (options.text !== undefined) {
            Component.appendContentTo(this.getTextElement(), options.text);
        }

        if (options.number !== undefined) {
            Component.appendContentTo(this.getNumberElement(), options.number);
        }
    }

    /**
     * setIcon
     * @param {IconFa} symbole
     * @param {InfoBoxBg} bg
     */
    public setIcon(symbole: IconFa, bg: InfoBoxBg): void {
        const iconBox = jQuery(`<span class="info-box-icon ${bg} elevation-1"></span>`).appendTo(this._element);

        new Icon({symbol: symbole}).appendTo(iconBox);
    }

    /**
     * Return the content element
     * @returns {JQuery<HTMLDivElement>}
     */
    public getContentElement(): JQuery<HTMLDivElement> {
        if (this._contentElement === null) {
            this._contentElement = jQuery<HTMLDivElement>('<div class="info-box-content"></div>').appendTo(this._element);
        }

        return this._contentElement;
    }

    /**
     * Return the text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    public getTextElement(): JQuery<HTMLSpanElement> {
        if (this._textElement === null) {
            this._textElement = jQuery<HTMLSpanElement>('<span class="info-box-text"></span>').appendTo(this.getContentElement());
        }

        return this._textElement;
    }

    /**
     * Get number element
     * @returns {JQuery<HTMLSpanElement>}
     */
    public getNumberElement(): JQuery<HTMLSpanElement> {
        if (this._numberElement === null) {
            this._numberElement = jQuery<HTMLSpanElement>('<span class="info-box-number"></span>').appendTo(this.getContentElement());
        }

        return this._numberElement;
    }

}
