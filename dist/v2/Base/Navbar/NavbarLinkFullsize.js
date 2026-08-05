"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavbarLinkFullsize = void 0;
/**
 * NavbarLinkFullsize (the fullscreen toggle)
 */
class NavbarLinkFullsize {
    /**
     * li element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     */
    constructor(navbarPosition) {
        this._element = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());
        const a = jQuery('<a class="nav-link" data-lte-toggle="fullscreen" href="#" role="button" />').appendTo(this._element);
        jQuery('<i class="fas fa-expand-arrows-alt" />').appendTo(a);
    }
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement() {
        return this._element;
    }
}
exports.NavbarLinkFullsize = NavbarLinkFullsize;
