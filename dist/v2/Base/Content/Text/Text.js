"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Text = exports.TextAlignment = void 0;
const Widget_1 = require("../../Widget");
/**
 * TextAlignment
 */
var TextAlignment;
(function (TextAlignment) {
    TextAlignment["none"] = "";
    TextAlignment["center"] = "text-center";
})(TextAlignment || (exports.TextAlignment = TextAlignment = {}));
/**
 * Text object
 */
class Text extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TextOptions} opt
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
        const align = options.align ?? TextAlignment.none;
        const classes = [];
        if (align !== TextAlignment.none) {
            classes.push(align);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
}
exports.Text = Text;
