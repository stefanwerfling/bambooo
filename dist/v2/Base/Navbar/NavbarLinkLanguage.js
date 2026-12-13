"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavbarLinkLanguage = void 0;
const UtilHtml_js_1 = require("../../../Core/Utils/UtilHtml.js");
/**
 * NavbarLinkLanguage (a language dropdown inside a navbar position)
 */
class NavbarLinkLanguage {
    /**
     * li element
     * @protected
     * @member {JQuery<HTMLLIElement>}
     */
    _element;
    /**
     * link
     * @protected
     * @member {JQuery<HTMLAnchorElement>}
     */
    _a;
    /**
     * lang menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _menu;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {NavbarLinkLanguageOptions} opt
     */
    constructor(navbarPosition, opt) {
        this._element = jQuery('<li class="nav-item" />').appendTo(navbarPosition.getElement());
        // Bootstrap 5: data-bs-toggle + dropdown-menu-end
        this._a = jQuery('<a class="nav-link" data-bs-toggle="dropdown" href="#" />').appendTo(this._element);
        this._menu = jQuery('<div class="dropdown-menu dropdown-menu-end p-0" />').appendTo(this._element);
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
    addLang(lang, click) {
        const entry = jQuery('<a href="#" class="dropdown-item"/>').attr('id', `lang-${lang.getCountryCode()}`).appendTo(this._menu);
        jQuery('<i class="flag-icon mr-2"/>').addClass(`flag-icon-${lang.getCountryCode()}`).appendTo(entry);
        entry.append(UtilHtml_js_1.UtilHtml.text(` ${lang.getLangTitle()}`));
        entry.off('click').on('click', () => {
            this.setActiv(lang.getCountryCode(), false);
            click(lang);
        });
    }
    /**
     * setActiv
     * @param {string} countryCode
     * @param {boolean} triggerClick
     */
    setActiv(countryCode, triggerClick) {
        this._a.empty();
        this._menu.find('.active').each((_index, element) => {
            jQuery(element).removeClass('active');
        });
        this._menu.find('[id]').filter((_index, element) => element.id === `lang-${countryCode}`).each((_index, element) => {
            jQuery(element).addClass('active');
        });
        jQuery(`<i class="flag-icon flag-icon-${countryCode} mr-2"></i>`).appendTo(this._a);
        if (triggerClick) {
            this._menu.find('[id]').filter((_index, element) => element.id === `lang-${countryCode}`).each((_index, element) => {
                jQuery(element).trigger('click');
            });
        }
    }
}
exports.NavbarLinkLanguage = NavbarLinkLanguage;
