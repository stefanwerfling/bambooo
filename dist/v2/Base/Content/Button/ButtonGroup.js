"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonGroup = void 0;
const Widget_1 = require("../../Widget");
/**
 * ButtonGroup object
 */
class ButtonGroup extends Widget_1.Widget {
    /**
     * Constructor
     * @param {ButtonGroupOptions} opt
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
        const classes = ['btn-group'];
        if (options.addClass) {
            classes.push(options.addClass);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
}
exports.ButtonGroup = ButtonGroup;
