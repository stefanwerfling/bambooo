"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfoBox = exports.InfoBoxMb = exports.InfoBoxBg = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
const Icon_1 = require("../Icon/Icon");
/**
 * InfoBoxBg
 */
var InfoBoxBg;
(function (InfoBoxBg) {
    InfoBoxBg["none"] = "";
    InfoBoxBg["light"] = "bg-light";
    InfoBoxBg["success"] = "bg-success";
    InfoBoxBg["warning"] = "bg-warning";
    InfoBoxBg["info"] = "bg-info";
})(InfoBoxBg || (exports.InfoBoxBg = InfoBoxBg = {}));
/**
 * InfoBoxMb
 */
var InfoBoxMb;
(function (InfoBoxMb) {
    InfoBoxMb["none"] = "";
    InfoBoxMb["mb3"] = "mb-3";
})(InfoBoxMb || (exports.InfoBoxMb = InfoBoxMb = {}));
/**
 * InfoBox object
 */
class InfoBox extends Widget_1.Widget {
    /**
     * infobox content element
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    _contentElement = null;
    /**
     * infobox text element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    _textElement = null;
    /**
     * infobox number element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    _numberElement = null;
    /**
     * Constructor
     * @param {InfoBoxOptions} opt
     */
    constructor(opt) {
        let options = {};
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
        const bg = options.bg ?? InfoBoxBg.light;
        const mb = options.mb ?? InfoBoxMb.none;
        const classes = ['info-box'];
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
            Component_1.Component.appendContentTo(this.getTextElement(), options.text);
        }
        if (options.number !== undefined) {
            Component_1.Component.appendContentTo(this.getNumberElement(), options.number);
        }
    }
    /**
     * setIcon
     * @param {IconFa} symbole
     * @param {InfoBoxBg} bg
     */
    setIcon(symbole, bg) {
        const iconBox = jQuery(`<span class="info-box-icon ${bg} elevation-1"></span>`).appendTo(this._element);
        new Icon_1.Icon({ symbol: symbole }).appendTo(iconBox);
    }
    /**
     * Return the content element
     * @returns {JQuery<HTMLDivElement>}
     */
    getContentElement() {
        if (this._contentElement === null) {
            this._contentElement = jQuery('<div class="info-box-content"></div>').appendTo(this._element);
        }
        return this._contentElement;
    }
    /**
     * Return the text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getTextElement() {
        if (this._textElement === null) {
            this._textElement = jQuery('<span class="info-box-text"></span>').appendTo(this.getContentElement());
        }
        return this._textElement;
    }
    /**
     * Get number element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getNumberElement() {
        if (this._numberElement === null) {
            this._numberElement = jQuery('<span class="info-box-number"></span>').appendTo(this.getContentElement());
        }
        return this._numberElement;
    }
}
exports.InfoBox = InfoBox;
