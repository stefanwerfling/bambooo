"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tr = void 0;
const Widget_1 = require("../../Widget");
/**
 * Tr object
 */
class Tr extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TrOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<tr />');
        super(options);
    }
}
exports.Tr = Tr;
