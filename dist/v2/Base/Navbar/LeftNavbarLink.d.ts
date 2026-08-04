import { ComponentContent } from '../Component';
import { IconFa } from '../Content/Icon/Icon';
import { NavbarPosition } from './NavbarPosition';
/**
 * Link function call
 */
export type LeftNavbarLinkFn = (event: JQuery.ClickEvent) => void;
/**
 * LeftNavbarLink (a text/icon link inside a navbar position)
 */
export declare class LeftNavbarLink {
    /**
     * list element
     * @protected
     * @member {JQuery}
     */
    protected _liElement: JQuery;
    /**
     * link element
     * @protected
     * @member {JQuery}
     */
    protected _aElement: JQuery;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {ComponentContent} title
     * @param {LeftNavbarLinkFn|null} onClickFn
     * @param {string} linkClass
     * @param {IconFa|string|null} icon
     */
    constructor(navbarPosition: NavbarPosition, title: ComponentContent, onClickFn?: LeftNavbarLinkFn | null, linkClass?: string, icon?: IconFa | string | null);
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement(): JQuery;
    /**
     * getAElement
     * @returns {JQuery}
     */
    getAElement(): JQuery;
}
