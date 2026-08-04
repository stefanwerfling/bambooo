import { NavbarPosition } from './NavbarPosition';
/**
 * NavbarLinkFullsize (the fullscreen toggle)
 */
export declare class NavbarLinkFullsize {
    /**
     * li element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     */
    constructor(navbarPosition: NavbarPosition);
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement(): JQuery;
}
