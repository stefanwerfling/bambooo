"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Image = exports.ImageType = exports.ImageArt = void 0;
const Widget_1 = require("../../Widget");
/**
 * ImageArt
 */
var ImageArt;
(function (ImageArt) {
    ImageArt["base"] = "";
    ImageArt["profile"] = "profile-user-img";
})(ImageArt || (exports.ImageArt = ImageArt = {}));
/**
 * ImageType
 */
var ImageType;
(function (ImageType) {
    ImageType["none"] = "";
    ImageType["fluidCircle"] = "img-fluid img-circle";
})(ImageType || (exports.ImageType = ImageType = {}));
/**
 * Image object
 */
class Image extends Widget_1.Widget {
    /**
     * Constructor
     * @param {ImageOptions} opt
     */
    constructor(opt) {
        let options = {};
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
        const classes = [];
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
    setUrl(url) {
        this._element.attr('src', url);
    }
    /**
     * Set the alt text
     * @param {string} alt
     */
    setAlt(alt) {
        this._element.attr('alt', alt);
    }
}
exports.Image = Image;
