import {ILang} from '../../Lang/ILang';
import {NavbarPosition} from './NavbarPosition';
import {UtilHtml} from '../../../Core/Utils/UtilHtml.js';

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
    langs?: {lang: ILang; click: ChangeLangClickFn}[];

    /**
     * Active country code
     * @member {string}
     */
    active?: string;
};

/**
 * NavbarLinkLanguage (a language dropdown inside a navbar position)
 */
export class NavbarLinkLanguage {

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
    public constructor(navbarPosition: NavbarPosition, opt?: NavbarLinkLanguageOptions) {
        this._element = jQuery<HTMLLIElement>('<li class="nav-item" />').appendTo(navbarPosition.getElement());

        // Bootstrap 5: data-bs-toggle + dropdown-menu-end
        this._a = jQuery<HTMLAnchorElement>('<a class="nav-link" data-bs-toggle="dropdown" href="#" />').appendTo(this._element);
        this._menu = jQuery<HTMLDivElement>('<div class="dropdown-menu dropdown-menu-end p-0" />').appendTo(this._element);

        if (opt?.langs !== undefined) {
            for (const entry of opt.langs) {
                this.addLang(entry.lang, entry.click);
            }
        }

        if (opt?.active !== undefined) {
            this.setActiv(opt.active, false);
        }
    }

    /**
     * addLang
     * @param {ILang} lang
     * @param {ChangeLangClickFn} click
     */
    public addLang(lang: ILang, click: ChangeLangClickFn): void {
        const entry = jQuery('<a href="#" class="dropdown-item"/>').attr('id', `lang-${lang.getCountryCode()}`).appendTo(this._menu);
        jQuery('<i class="flag-icon mr-2"/>').addClass(`flag-icon-${lang.getCountryCode()}`).appendTo(entry);
        entry.append(UtilHtml.text(` ${lang.getLangTitle()}`));

        entry.off('click').on('click', (): void => {
            this.setActiv(lang.getCountryCode(), false);
            click(lang);
        });
    }

    /**
     * setActiv
     * @param {string} countryCode
     * @param {boolean} triggerClick
     */
    public setActiv(countryCode: string, triggerClick: boolean): void {
        this._a.empty();

        this._menu.find('.active').each((_index: number, element: HTMLElement): void => {
            jQuery(element).removeClass('active');
        });

        this._menu.find('[id]').filter((_index, element): boolean => element.id === `lang-${countryCode}`).each((_index: number, element: HTMLElement): void => {
            jQuery(element).addClass('active');
        });

        jQuery(`<i class="flag-icon flag-icon-${countryCode} mr-2"></i>`).appendTo(this._a);

        if (triggerClick) {
            this._menu.find('[id]').filter((_index, element): boolean => element.id === `lang-${countryCode}`).each((_index: number, element: HTMLElement): void => {
                jQuery(element).trigger('click');
            });
        }
    }

}
