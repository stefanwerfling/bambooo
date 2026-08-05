import {NavbarPosition} from './NavbarPosition';

/**
 * NavbarLinkFullsize (the fullscreen toggle)
 */
export class NavbarLinkFullsize {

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
    public constructor(navbarPosition: NavbarPosition) {
        this._element = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());

        const a = jQuery('<a class="nav-link" data-lte-toggle="fullscreen" href="#" role="button" />').appendTo(this._element);
        jQuery('<i class="fas fa-expand-arrows-alt" />').appendTo(a);
    }

    /**
     * getLiElement
     * @returns {JQuery}
     */
    public getLiElement(): JQuery {
        return this._element;
    }

}
