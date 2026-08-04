"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrongText = void 0;
const Widget_1 = require("../../Widget");
/**
 * StrongText object
 */
class StrongText extends Widget_1.Widget {
    /**
     * Constructor
     * @param {StrongTextOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<strong/>');
        super(options);
        if (options.text !== undefined) {
            this.addText(options.text);
        }
    }
    /**
     * Add text
     * @param {string|JQuery} text
     */
    addText(text) {
        this._element.append(text);
    }
}
exports.StrongText = StrongText;
