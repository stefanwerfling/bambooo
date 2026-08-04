import { NavbarPosition } from './NavbarPosition';
/**
 * NavbarLinkButtonFn
 */
export type NavbarLinkButtonFn = (event: JQuery.ClickEvent) => void;
/**
 * NavbarLinkButton (an icon button inside a navbar position)
 */
export declare class NavbarLinkButton {
    /**
     * li element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {string} icon
     * @param {NavbarLinkButtonFn} click
     */
    constructor(navbarPosition: NavbarPosition, icon: string, click: NavbarLinkButtonFn);
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement(): JQuery;
}
