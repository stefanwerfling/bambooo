import {LangDefine} from '../../Lang/LangDefine.js';
import {Component, ComponentType} from '../Component.js';
import {UtilHtml} from '../../../Core/Utils/UtilHtml.js';

/**
 * ChangeLangClickFn
 */
export type ChangeLangClickFn = (lang: LangDefine) => void;

/**
 * NavbarLinkLanguage
 */
export class NavbarLinkLanguage extends Component<HTMLLIElement> {

    /**
     * link
     * @protected
     */
    protected _a: JQuery<HTMLAnchorElement>;

    /**
     * lang menu
     * @protected
     */
    protected _menu: JQuery<HTMLDivElement>;

    /**
     * Constructor
     * @param {ComponentType} element
     */
    public constructor(element: ComponentType) {
        super();

        const telement = this._getAnyElement(element);

        this._element = jQuery<HTMLLIElement>('<li class="nav-item" />').appendTo(telement);

        this._a = jQuery<HTMLAnchorElement>('<a class="nav-link" data-toggle="dropdown" href="#" />').appendTo(this._element);
        this._menu = jQuery<HTMLDivElement>('<div class="dropdown-menu dropdown-menu-right p-0" />').appendTo(this._element);
    }

    /**
     * addLang
     * @param {LangDefine} lang
     * @param {ChangeLangClickFn} click
     */
    public addLang(lang: LangDefine, click: ChangeLangClickFn): void {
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
        this._menu.find('.active').each((_index, element) => {
            jQuery(element).removeClass('active');
        });

        this._menu.find('[id]').filter((_index, element): boolean => element.id === `lang-${countryCode}`).each((_index, element) => {
            jQuery(element).addClass('active');
        });

        jQuery(`<i class="flag-icon flag-icon-${countryCode} mr-2"></i>`).appendTo(this._a);

        if (triggerClick) {
            this._menu.find('[id]').filter((_index, element): boolean => element.id === `lang-${countryCode}`).each((
                _index,
                element
            ) => {
                jQuery(element).trigger('click');
            });
        }
    }
}