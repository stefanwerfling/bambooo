import { ILang } from '../../Lang/ILang';
import { NavbarPosition } from './NavbarPosition';
/**
 * ChangeLangClickFn
 */
export type ChangeLangClickFn = (lang: ILang) => void;
/**
 * NavbarLinkLanguage options
 */
export type NavbarLinkLanguageOptions = {
    /**
     * Languages to add
     * @member {{lang: ILang; click: ChangeLangClickFn}[]}
     */
    langs?: {
        lang: ILang;
        click: ChangeLangClickFn;
    }[];
    /**
     * Active country code
     * @member {string}
     */
    active?: string;
};
/**
 * NavbarLinkLanguage (a language dropdown inside a navbar position)
 */
export declare class NavbarLinkLanguage {
    /**
     * li element
     * @protected
     * @member {JQuery<HTMLLIElement>}
     */
    protected _element: JQuery<HTMLLIElement>;
    /**
     * link
     * @protected
     * @member {JQuery<HTMLAnchorElement>}
     */
    protected _a: JQuery<HTMLAnchorElement>;
    /**
     * lang menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _menu: JQuery<HTMLDivElement>;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {NavbarLinkLanguageOptions} opt
     */
    constructor(navbarPosition: NavbarPosition, opt?: NavbarLinkLanguageOptions);
    /**
     * addLang
     * @param {ILang} lang
     * @param {ChangeLangClickFn} click
     */
    addLang(lang: ILang, click: ChangeLangClickFn): void;
    /**
     * setActiv
     * @param {string} countryCode
     * @param {boolean} triggerClick
     */
    setActiv(countryCode: string, triggerClick: boolean): void;
}
