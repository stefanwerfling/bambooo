import {NavbarPosition} from './NavbarPosition';

/**
 * NavbarLinkButtonFn
 */
export type NavbarLinkButtonFn = (event: JQuery.ClickEvent) => void;

/**
 * NavbarLinkButton (an icon button inside a navbar position)
 */
export class NavbarLinkButton {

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
    public constructor(navbarPosition: NavbarPosition, icon: string, click: NavbarLinkButtonFn) {
        this._element = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());

        const a = jQuery('<a class="nav-link" href="#" role="button" />').appendTo(this._element);
        jQuery(`<i class="fas ${icon}" />`).appendTo(a);

        a.on('click', (event: JQuery.ClickEvent): boolean => {
            click(event);
            return false;
        });
    }

    /**
     * getLiElement
     * @returns {JQuery}
     */
    public getLiElement(): JQuery {
        return this._element;
    }

}
