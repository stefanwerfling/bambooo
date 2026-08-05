"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Navbar = void 0;
const Widget_1 = require("../Widget");
const NavbarPosition_1 = require("./NavbarPosition");
/**
 * Navbar object
 */
class Navbar extends Widget_1.Widget {
    /**
     * Navbar left
     * @protected
     */
    _left;
    /**
     * Navbar right
     * @protected
     */
    _right = null;
    /**
     * Navbar page-actions (left, after the sidebar toggle) — a per-page area
     * that the page loader clears on every page change, so pages can add their
     * own action buttons without them accumulating across navigations.
     * @protected
     */
    _pageActions = null;
    /**
     * Constructor
     * @param {NavbarOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<nav/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = [
            'app-header',
            'navbar',
            'navbar-expand',
            'bg-body'
        ].concat(options.class);
        let left = options.left;
        if (!left) {
            left = new NavbarPosition_1.NavbarPosition({
                postionType: NavbarPosition_1.NavbarPositionType.left
            });
        }
        const right = options.right;
        let children = [];
        if (options.children) {
            children = options.children;
        }
        const baseChildren = [left];
        if (right) {
            baseChildren.push(right);
        }
        children = baseChildren.concat(children);
        options.children = children;
        super(options);
        this._left = left;
        jQuery('<li class="nav-item"><a class="nav-link" data-lte-toggle="sidebar" href="#" role="button"><i class="fas fa-bars"></i></a></li>').prependTo(left.getElement());
        if (right) {
            this._right = right;
        }
    }
    /**
     * Return the left Navbar position
     * @returns {NavbarPosition}
     */
    getLeftNavbar() {
        return this._left;
    }
    /**
     * Return the page-actions Navbar position (left, created and appended
     * lazily). Cleared per page by {@link clearPageActions}.
     * @returns {NavbarPosition}
     */
    getPageActionNavbar() {
        if (this._pageActions === null) {
            this._pageActions = new NavbarPosition_1.NavbarPosition({
                postionType: NavbarPosition_1.NavbarPositionType.left
            });
            this._children.push(this._pageActions);
            // Place it right after the left navbar (the sidebar toggle) so page
            // actions sit on the LEFT, before the right-aligned group.
            this._pageActions.getElement().insertAfter(this._left.getElement());
        }
        return this._pageActions;
    }
    /**
     * Remove all page-specific action items from the navbar.
     */
    clearPageActions() {
        if (this._pageActions !== null) {
            this._pageActions.getElement().empty();
        }
    }
    /**
     * Return the right Navbar position (created and appended lazily)
     * @returns {NavbarPosition}
     */
    getRightNavbar() {
        if (this._right === null) {
            this._right = new NavbarPosition_1.NavbarPosition({
                postionType: NavbarPosition_1.NavbarPositionType.right
            });
            this._children.push(this._right);
            this.append(this._right);
        }
        return this._right;
    }
}
exports.Navbar = Navbar;
