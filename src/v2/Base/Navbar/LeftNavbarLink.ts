import {Component, ComponentContent} from '../Component';
import {Icon, IconFa} from '../Content/Icon/Icon';
import {NavbarPosition} from './NavbarPosition';

/**
 * Link function call
 */
export type LeftNavbarLinkFn = (event: JQuery.ClickEvent) => void;

/**
 * LeftNavbarLink (a text/icon link inside a navbar position)
 */
export class LeftNavbarLink {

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
    public constructor(
        navbarPosition: NavbarPosition,
        title: ComponentContent,
        onClickFn?: LeftNavbarLinkFn|null,
        linkClass: string = '',
        icon: IconFa|string|null = null
    ) {
        this._liElement = jQuery('<li class="nav-item d-none d-sm-inline-block" />').appendTo(navbarPosition.getElement());
        this._aElement = jQuery(`<a href="#" class="nav-link ${linkClass}"></a>`).appendTo(this._liElement);

        if (icon !== null) {
            new Icon({symbol: icon}).appendTo(this._aElement);
            this._aElement.append('&nbsp;');
        }

        const textDiv = jQuery('<span></span>').appendTo(this._aElement);
        Component.appendContentTo(textDiv, title);

        if (onClickFn) {
            this._aElement.on('click', onClickFn);
        } else if (onClickFn !== null) {
            this._aElement.on('click', (): boolean => {
                return false;
            });
        }
    }

    /**
     * getLiElement
     * @returns {JQuery}
     */
    public getLiElement(): JQuery {
        return this._liElement;
    }

    /**
     * getAElement
     * @returns {JQuery}
     */
    public getAElement(): JQuery {
        return this._aElement;
    }

}
