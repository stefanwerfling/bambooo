"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Content = void 0;
/**
 * Content (adopts the AdminLTE .content-wrapper and adds a container-fluid)
 */
class Content {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * content fluid element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _contentFluidElement;
    /**
     * Constructor
     * @param {JQuery} element
     */
    constructor(element) {
        if (element) {
            this._element = element;
        }
        else {
            this._element = jQuery('.content-wrapper');
        }
        if (this._element.length === 0) {
            throw Error('content element not found!');
        }
        this._contentFluidElement = jQuery('<div class="container-fluid"/>').appendTo(this._element);
    }
    /**
     * Return the element
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * getContentFluidElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getContentFluidElement() {
        return this._contentFluidElement;
    }
    /**
     * empty
     */
    empty() {
        this._contentFluidElement.empty();
    }
}
exports.Content = Content;
