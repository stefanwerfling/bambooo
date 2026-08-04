"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentWrapper = void 0;
const Content_1 = require("./Content");
const ContentHeader_1 = require("./ContentHeader");
/**
 * ContentWrapper
 */
class ContentWrapper {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * content header
     * @protected
     * @member {ContentHeader}
     */
    _contentHeader;
    /**
     * content
     * @protected
     * @member {Content}
     */
    _content;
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
            throw Error('content wrapper element not found!');
        }
        const ch = jQuery('<div class="content-header" />').appendTo(this._element);
        this._contentHeader = new ContentHeader_1.ContentHeader(ch);
        const c = jQuery('<section class="content" />').appendTo(this._element);
        this._content = new Content_1.Content(c);
    }
    /**
     * getElement
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * getContentHeader
     * @returns {ContentHeader}
     */
    getContentHeader() {
        return this._contentHeader;
    }
    /**
     * getContent
     * @returns {Content}
     */
    getContent() {
        return this._content;
    }
}
exports.ContentWrapper = ContentWrapper;
