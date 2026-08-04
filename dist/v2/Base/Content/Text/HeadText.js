"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeadText = void 0;
const Widget_1 = require("../../Widget");
/**
 * HeadText object (H head element)
 */
class HeadText extends Widget_1.Widget {
    /**
     * Constructor
     * @param {HeadTextOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        const hnum = options.hnum ?? 1;
        options.element = jQuery(`<h${hnum}/>`);
        super(options);
        if (options.title !== undefined) {
            this.setTitle(options.title);
        }
    }
    /**
     * Set title
     * @param {string|JQuery} title
     */
    setTitle(title) {
        this._element.empty().append(title);
    }
}
exports.HeadText = HeadText;
