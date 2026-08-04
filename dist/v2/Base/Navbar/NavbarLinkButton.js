"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavbarLinkButton = void 0;
/**
 * NavbarLinkButton (an icon button inside a navbar position)
 */
class NavbarLinkButton {
    /**
     * li element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {string} icon
     * @param {NavbarLinkButtonFn} click
     */
    constructor(navbarPosition, icon, click) {
        this._element = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());
        const a = jQuery('<a class="nav-link" href="#" role="button" />').appendTo(this._element);
        jQuery(`<i class="fas ${icon}" />`).appendTo(a);
        a.on('click', (event) => {
            click(event);
            return false;
        });
    }
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement() {
        return this._element;
    }
}
exports.NavbarLinkButton = NavbarLinkButton;
