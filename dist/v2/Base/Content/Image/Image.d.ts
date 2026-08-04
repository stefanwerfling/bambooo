import { Widget, WidgetOptions } from '../../Widget';
/**
 * ImageArt
 */
export declare enum ImageArt {
    base = "",
    profile = "profile-user-img"
}
/**
 * ImageType
 */
export declare enum ImageType {
    none = "",
    fluidCircle = "img-fluid img-circle"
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
export declare class Image extends Widget {
    /**
     * Constructor
     * @param {ImageOptions} opt
     */
    constructor(opt?: ImageOptions);
    /**
     * Set the image url
     * @param {string} url
     */
    setUrl(url: string): void;
    /**
     * Set the alt text
     * @param {string} alt
     */
    setAlt(alt: string): void;
}
