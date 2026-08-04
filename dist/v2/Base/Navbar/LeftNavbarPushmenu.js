"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeftNavbarPushmenu = void 0;
/**
 * LeftNavbarPushmenu (the sidebar toggle button)
 */
class LeftNavbarPushmenu {
    /**
     * li
     * @protected
     * @member {JQuery}
     */
    _li;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     */
    constructor(navbarPosition) {
        this._li = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());
        jQuery('<a class="nav-link" data-widget="pushmenu" href="#" role="button"><i class="fas fa-bars"></i></a>').appendTo(this._li);
    }
    /**
     * Get li element
     * @returns {JQuery}
     */
    getLiElement() {
        return this._li;
    }
}
exports.LeftNavbarPushmenu = LeftNavbarPushmenu;
