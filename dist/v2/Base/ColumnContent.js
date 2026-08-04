"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ColumnContent = void 0;
const Component_1 = require("./Component");
/**
 * ColumnContent (stacks content with <br> separators)
 */
class ColumnContent {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Constructor
     * @param {ComponentContent[]} elements
     * @param {JQuery} toElement
     */
    constructor(elements, toElement) {
        if (toElement) {
            this._element = toElement;
        }
        else {
            this._element = jQuery('<span />');
        }
        if (elements) {
            for (const telement of elements) {
                this.add(telement);
            }
        }
    }
    /**
     * Return the element
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * add
     * @param {ComponentContent} element
     */
    add(element) {
        if (!Component_1.Component.isEmpty(this._element)) {
            this._element.append('<br>');
        }
        Component_1.Component.appendContentTo(this._element, element);
    }
}
exports.ColumnContent = ColumnContent;
