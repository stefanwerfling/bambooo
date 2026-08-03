import {Widget, WidgetOptions} from '../../Widget';

/**
 * ImageArt
 */
export enum ImageArt {
    base = '',
    profile = 'profile-user-img'
}

/**
 * ImageType
 */
export enum ImageType {
    none = '',
    fluidCircle = 'img-fluid img-circle'
}

/**
 * Image options
 */
export type ImageOptions = WidgetOptions & {
    url?: string;
    art?: ImageArt;
    type?: ImageType;
    alt?: string;
};

/**
 * Image object
 */
export class Image extends Widget {

    /**
     * Constructor
     * @param {ImageOptions} opt
     */
    public constructor(opt?: ImageOptions) {
        let options: ImageOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<img alt=""/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const art = options.art ?? ImageArt.base;
        const type = options.type ?? ImageType.none;
        const classes: string[] = [];

        if (art !== ImageArt.base) {
            classes.push(art);
        }

        if (type !== ImageType.none) {
            classes.push(type);
        }

        options.class = classes.concat(options.class);

        super(options);

        if (options.url !== undefined) {
            this.setUrl(options.url);
        }

        if (options.alt !== undefined) {
            this.setAlt(options.alt);
        }
    }

    /**
     * Set the image url
     * @param {string} url
     */
    public setUrl(url: string): void {
        this._element.attr('src', url);
    }

    /**
     * Set the alt text
     * @param {string} alt
     */
    public setAlt(alt: string): void {
        this._element.attr('alt', alt);
    }

}