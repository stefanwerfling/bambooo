"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentHeader = void 0;
const Component_1 = require("./Component");
/**
 * Content header
 */
class ContentHeader {
    /**
     * Element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Title
     * @protected
     * @member {ComponentContent}
     */
    _title = '';
    /**
     * Constructor
     * @param {JQuery} element
     * @param {ComponentContent} title
     */
    constructor(element, title) {
        if (element) {
            this._element = element;
        }
        else {
            this._element = jQuery('.app-content-header');
        }
        this._element.append('      <div class="container-fluid">\n' +
            '        <div class="row mb-2">\n' +
            '          <div class="col-sm-6" id="ch_title">\n' +
            '          </div><!-- /.col -->\n' +
            '          <div class="col-sm-6">\n' +
            '          </div><!-- /.col -->\n' +
            '        </div><!-- /.row -->\n' +
            '      </div><!-- /.container-fluid -->');
        if (title !== undefined) {
            this.setTitle(title);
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
     * Set the title
     * @param {ComponentContent} title
     */
    setTitle(title) {
        this._title = title;
        const chTitle = this._element.find('#ch_title').empty();
        const h1 = jQuery('<h1 class="m-0"></h1>').appendTo(chTitle);
        Component_1.Component.appendContentTo(h1, title);
    }
    /**
     * Return the content header title
     * @returns {ComponentContent}
     */
    getTitle() {
        return this._title;
    }
}
exports.ContentHeader = ContentHeader;
