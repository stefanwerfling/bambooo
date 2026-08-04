"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentRow = exports.ContentRowClass = void 0;
const Content_1 = require("../Content");
const ContentWrapper_1 = require("../ContentWrapper");
/**
 * ContentRowClass
 */
var ContentRowClass;
(function (ContentRowClass) {
    ContentRowClass["none"] = "";
    ContentRowClass["mb2"] = "mb-2";
})(ContentRowClass || (exports.ContentRowClass = ContentRowClass = {}));
/**
 * ContentRow
 */
class ContentRow {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Constructor
     * @param {Content|ContentWrapper|JQuery} content
     * @param {ContentRowClass} rowclass
     */
    constructor(content, rowclass) {
        let target;
        if (content instanceof ContentWrapper_1.ContentWrapper) {
            target = content.getContent().getContentFluidElement();
        }
        else if (content instanceof Content_1.Content) {
            target = content.getContentFluidElement();
        }
        else {
            target = content;
        }
        this._element = jQuery('<div class="row" />').appendTo(target);
        if (rowclass) {
            this._element.addClass(`${rowclass}`);
        }
    }
    /**
     * getElement
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
}
exports.ContentRow = ContentRow;
