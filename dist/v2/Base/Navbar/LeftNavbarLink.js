"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeftNavbarLink = void 0;
const Component_1 = require("../Component");
const Icon_1 = require("../Content/Icon/Icon");
/**
 * LeftNavbarLink (a text/icon link inside a navbar position)
 */
class LeftNavbarLink {
    /**
     * list element
     * @protected
     * @member {JQuery}
     */
    _liElement;
    /**
     * link element
     * @protected
     * @member {JQuery}
     */
    _aElement;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {ComponentContent} title
     * @param {LeftNavbarLinkFn|null} onClickFn
     * @param {string} linkClass
     * @param {IconFa|string|null} icon
     */
    constructor(navbarPosition, title, onClickFn, linkClass = '', icon = null) {
        this._liElement = jQuery('<li class="nav-item d-none d-sm-inline-block" />').appendTo(navbarPosition.getElement());
        this._aElement = jQuery(`<a href="#" class="nav-link ${linkClass}"></a>`).appendTo(this._liElement);
        if (icon !== null) {
            new Icon_1.Icon({ symbol: icon }).appendTo(this._aElement);
            this._aElement.append('&nbsp;');
        }
        const textDiv = jQuery('<span></span>').appendTo(this._aElement);
        Component_1.Component.appendContentTo(textDiv, title);
        if (onClickFn) {
            this._aElement.on('click', onClickFn);
        }
        else if (onClickFn !== null) {
            this._aElement.on('click', () => {
                return false;
            });
        }
    }
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement() {
        return this._liElement;
    }
    /**
     * getAElement
     * @returns {JQuery}
     */
    getAElement() {
        return this._aElement;
    }
}
exports.LeftNavbarLink = LeftNavbarLink;
