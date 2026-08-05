"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputGroup = void 0;
const Widget_1 = require("../../Widget");
/**
 * InputGroup — a simple Bootstrap `.input-group` container.
 */
class InputGroup extends Widget_1.Widget {
    /**
     * Constructor
     * @param {InputGroupOptions} opt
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
        options.class = ['input-group'].concat(options.class);
        super(options);
    }
}
exports.InputGroup = InputGroup;
