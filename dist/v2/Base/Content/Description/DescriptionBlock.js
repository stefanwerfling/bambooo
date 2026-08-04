"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescriptionBlock = exports.DescriptionBlockBorder = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * DescriptionBlockBorder
 *
 * Note: Bootstrap 5 (AdminLTE 4) renamed the `border-right` utility to
 * `border-end`, so the v2 port uses the Bootstrap 5 class.
 */
var DescriptionBlockBorder;
(function (DescriptionBlockBorder) {
    DescriptionBlockBorder["none"] = "";
    DescriptionBlockBorder["right"] = "border-end";
})(DescriptionBlockBorder || (exports.DescriptionBlockBorder = DescriptionBlockBorder = {}));
/**
 * DescriptionBlock object
 */
class DescriptionBlock extends Widget_1.Widget {
    /**
     * h5
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    _h5;
    /**
     * span
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    _span;
    /**
     * Constructor
     * @param {DescriptionBlockOptions} opt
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
        const border = options.border ?? DescriptionBlockBorder.right;
        const classes = ['description-block'];
        if (border !== DescriptionBlockBorder.none) {
            classes.push(border);
        }
        options.class = classes.concat(options.class);
        super(options);
        this._h5 = jQuery('<h5 class="description-header" />').appendTo(this._element);
        this._span = jQuery('<span class="description-text" />').appendTo(this._element);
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
    setHeader(str) {
        Component_1.Component.appendContentTo(this._h5.empty(), str);
    }
    /**
     * setText
     * @param {string|JQuery} str
     */
    setText(str) {
        Component_1.Component.appendContentTo(this._span.empty(), str);
    }
    /**
     * Get text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getTextElement() {
        return this._span;
    }
}
exports.DescriptionBlock = DescriptionBlock;
