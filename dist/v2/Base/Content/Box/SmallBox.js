"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmallBox = exports.SmallBoxBg = void 0;
const Widget_1 = require("../../Widget");
/**
 * SmallBoxBg
 */
var SmallBoxBg;
(function (SmallBoxBg) {
    SmallBoxBg["info"] = "bg-info";
    SmallBoxBg["success"] = "bg-success";
    SmallBoxBg["warning"] = "bg-warning";
    SmallBoxBg["danger"] = "bg-danger";
})(SmallBoxBg || (exports.SmallBoxBg = SmallBoxBg = {}));
/**
 * SmallBox object
 */
class SmallBox extends Widget_1.Widget {
    /**
     * Small box background
     * @protected
     * @member {SmallBoxBg|null}
     */
    _bg = null;
    /**
     * Inner element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _innerElement;
    /**
     * Icon element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _iconElement;
    /**
     * Footer element
     * @protected
     * @member {JQuery<HTMLAnchorElement>}
     */
    _footerElement;
    /**
     * h3 element
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    _h3Element;
    /**
     * p element
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    _pElement;
    /**
     * Constructor
     * @param {SmallBoxOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="small-box" />');
        super(options);
        this.setBoxBg(options.bg ?? SmallBoxBg.info);
        this._innerElement = jQuery('<div class="inner" />').appendTo(this._element);
        this._h3Element = jQuery('<h3 />').appendTo(this._innerElement);
        this._pElement = jQuery('<p />').appendTo(this._innerElement);
        this._iconElement = jQuery('<div class="icon" />').appendTo(this._element);
        this._footerElement = jQuery('<a href="#" class="small-box-footer"/>').appendTo(this._element);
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
    setBoxBg(bg) {
        this._bg = bg;
        this._element.removeClass().addClass(`small-box ${bg}`);
    }
    /**
     * Get box background
     * @returns {SmallBoxBg}
     */
    getBoxBg() {
        return this._bg;
    }
    /**
     * Set H3 text
     * @param {string} text
     */
    setH3Text(text) {
        this._h3Element.empty().append(text);
    }
    /**
     * Set H3 sup
     * @param {string} text
     */
    setH3Sup(text) {
        jQuery(`<sup style="font-size: 20px">${text}</sup>`).appendTo(this._h3Element);
    }
    /**
     * Set text
     * @param {string} text
     */
    setText(text) {
        this._pElement.empty().append(text);
    }
    /**
     * Set foot text link
     * @param {string} text
     */
    setFootTextLink(text) {
        this._footerElement.empty().append(`${text} <i class="fas fa-arrow-circle-right"></i>`);
    }
    /**
     * Set icon
     * @param {string} iconClass
     */
    setIcon(iconClass) {
        this._iconElement.empty().append(jQuery(`<i class="ion ${iconClass}" />`));
    }
}
exports.SmallBox = SmallBox;
