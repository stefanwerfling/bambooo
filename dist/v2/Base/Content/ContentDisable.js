"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentDisable = void 0;
const Widget_1 = require("../Widget");
/**
 * ContentDisable (a dark overlay to disable content)
 */
class ContentDisable extends Widget_1.Widget {
    /**
     * Constructor
     * @param {ContentDisableOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="overlay dark"></div>');
        super(options);
    }
}
exports.ContentDisable = ContentDisable;
