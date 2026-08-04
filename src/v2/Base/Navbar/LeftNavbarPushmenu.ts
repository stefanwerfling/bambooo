import {NavbarPosition} from './NavbarPosition';

/**
 * LeftNavbarPushmenu (the sidebar toggle button)
 */
export class LeftNavbarPushmenu {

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
    public constructor(navbarPosition: NavbarPosition) {
        this._li = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());
        jQuery('<a class="nav-link" data-widget="pushmenu" href="#" role="button"><i class="fas fa-bars"></i></a>').appendTo(this._li);
    }

    /**
     * Get li element
     * @returns {JQuery}
     */
    public getLiElement(): JQuery {
        return this._li;
    }

}
