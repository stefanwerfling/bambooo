import {Component, ComponentChildrenFunc} from '../Component';
import {Widget, WidgetOptions} from '../Widget';
import {NavbarPosition, NavbarPositionType} from './NavbarPosition';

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
export class Navbar extends Widget {

    /**
     * Navbar left
     * @protected
     */
    protected _left: NavbarPosition;

    /**
     * Navbar right
     * @protected
     */
    protected _right: NavbarPosition|null = null;

    /**
     * Navbar page-actions (left, after the sidebar toggle) — a per-page area
     * that the page loader clears on every page change, so pages can add their
     * own action buttons without them accumulating across navigations.
     * @protected
     */
    protected _pageActions: NavbarPosition|null = null;

    /**
     * Constructor
     * @param {NavbarOptions} opt
     */
    public constructor(opt?: NavbarOptions) {
        let options:NavbarOptions = {};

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
            left = new NavbarPosition({
                postionType: NavbarPositionType.left
            });
        }

        const right = options.right;

        let children: (Component|JQuery|string|ComponentChildrenFunc)[] = [];

        if (options.children) {
            children = options.children;
        }

        const baseChildren: (Component|JQuery|string|ComponentChildrenFunc)[] = [left];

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
    public getLeftNavbar(): NavbarPosition {
        return this._left;
    }

    /**
     * Return the page-actions Navbar position (left, created and appended
     * lazily). Cleared per page by {@link clearPageActions}.
     * @returns {NavbarPosition}
     */
    public getPageActionNavbar(): NavbarPosition {
        if (this._pageActions === null) {
            this._pageActions = new NavbarPosition({
                postionType: NavbarPositionType.left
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
    public clearPageActions(): void {
        if (this._pageActions !== null) {
            this._pageActions.getElement().empty();
        }
    }

    /**
     * Return the right Navbar position (created and appended lazily)
     * @returns {NavbarPosition}
     */
    public getRightNavbar(): NavbarPosition {
        if (this._right === null) {
            this._right = new NavbarPosition({
                postionType: NavbarPositionType.right
            });

            this._children.push(this._right);
            this.append(this._right);
        }

        return this._right;
    }

}