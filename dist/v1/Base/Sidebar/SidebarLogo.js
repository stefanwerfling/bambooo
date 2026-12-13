"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarLogo = void 0;
const Component_js_1 = require("../Component.js");
const UtilHtml_js_1 = require("../../../Core/Utils/UtilHtml.js");
/**
 * SidebarLogo
 */
class SidebarLogo {
    /**
     * element
     * @private
     */
    _element;
    /**
     * image url
     * @private
     */
    _image = '';
    /**
     * title
     * @private
     */
    _title = '';
    /**
     * Constructor
     * @param {ComponentType} element
     */
    constructor(element) {
        if (element) {
            this._element = Component_js_1.Component.getAnyElement(element);
        }
        else {
            throw Error('sidebar logo element not found!');
        }
    }
    /**
     * getElement
     * @return {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * setImage
     * @param {string} url
     */
    setImage(url) {
        this._image = url;
        this.render();
    }
    /**
     * setTitle
     * @param {string} title
     */
    setTitle(title) {
        this._title = title;
        this.render();
    }
    /**
     * render
     */
    render() {
        this._element.empty();
        this._element.append(`<img src="${UtilHtml_js_1.UtilHtml.escape(this._image)}" alt="${UtilHtml_js_1.UtilHtml.escape(this._title)}" class="brand-image img-circle elevation-3" style="opacity: .8">`);
        this._element.append(`<span class="brand-text font-weight-light">${UtilHtml_js_1.UtilHtml.escape(this._title)}</span>`);
    }
}
exports.SidebarLogo = SidebarLogo;
