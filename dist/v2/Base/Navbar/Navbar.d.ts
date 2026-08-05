import { Widget, WidgetOptions } from '../Widget';
import { NavbarPosition } from './NavbarPosition';
/**
 * Narbar options
 */
export type NavbarOptions = WidgetOptions & {
    left?: NavbarPosition;
    right?: NavbarPosition;
};
/**
 * Navbar object
 */
export declare class Navbar extends Widget {
    /**
     * Navbar left
     * @protected
     */
    protected _left: NavbarPosition;
    /**
     * Navbar right
     * @protected
     */
    protected _right: NavbarPosition | null;
    /**
     * Navbar page-actions (left, after the sidebar toggle) — a per-page area
     * that the page loader clears on every page change, so pages can add their
     * own action buttons without them accumulating across navigations.
     * @protected
     */
    protected _pageActions: NavbarPosition | null;
    /**
     * Constructor
     * @param {NavbarOptions} opt
     */
    constructor(opt?: NavbarOptions);
    /**
     * Return the left Navbar position
     * @returns {NavbarPosition}
     */
    getLeftNavbar(): NavbarPosition;
    /**
     * Return the page-actions Navbar position (left, created and appended
     * lazily). Cleared per page by {@link clearPageActions}.
     * @returns {NavbarPosition}
     */
    getPageActionNavbar(): NavbarPosition;
    /**
     * Remove all page-specific action items from the navbar.
     */
    clearPageActions(): void;
    /**
     * Return the right Navbar position (created and appended lazily)
     * @returns {NavbarPosition}
     */
    getRightNavbar(): NavbarPosition;
}
