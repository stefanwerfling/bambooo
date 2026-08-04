"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Td = void 0;
const Widget_1 = require("../../Widget");
/**
 * Td object
 */
class Td extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TdOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<td/>');
        super(options);
        if (options.colspan) {
            this._element.attr('colspan', `${options.colspan}`);
        }
        if (options.value !== undefined) {
            this.addValue(options.value);
        }
    }
    /**
     * Add a value
     * @param {Component|JQuery|string} avalue
     */
    addValue(avalue) {
        this.append(avalue);
    }
    /**
     * Add a text
     * @param {string} text
     */
    addText(text) {
        this._element.append(text);
    }
    /**
     * Add component
     * @param {Component|JQuery} component
     */
    addComponent(component) {
        this.append(component);
    }
}
exports.Td = Td;
