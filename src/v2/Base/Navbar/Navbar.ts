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