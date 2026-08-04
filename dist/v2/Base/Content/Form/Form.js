"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Form = void 0;
const Widget_1 = require("../../Widget");
/**
 * Form object
 */
class Form extends Widget_1.Widget {
    /**
     * Constructor
     * @param {FormOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<form></form>');
        super(options);
    }
}
exports.Form = Form;
