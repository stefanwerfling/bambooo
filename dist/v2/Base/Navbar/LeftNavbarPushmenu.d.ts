import { NavbarPosition } from './NavbarPosition';
/**
 * LeftNavbarPushmenu (the sidebar toggle button)
 */
export declare class LeftNavbarPushmenu {
    /**
     * li
     * @protected
     * @member {JQuery}
     */
    protected _li: JQuery;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     */
    constructor(navbarPosition: NavbarPosition);
    /**
     * Get li element
     * @returns {JQuery}
     */
    getLiElement(): JQuery;
}
