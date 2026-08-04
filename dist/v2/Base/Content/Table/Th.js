"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Th = void 0;
const Widget_1 = require("../../Widget");
/**
 * Th object
 */
class Th extends Widget_1.Widget {
    /**
     * Constructor
     * @param {ThOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<th/>');
        super(options);
        if (options.width) {
            this._element.css({
                width: options.width
            });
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
exports.Th = Th;
