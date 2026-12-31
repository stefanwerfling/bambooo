"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lang = void 0;
const sprintf_js_1 = require("sprintf-js");
/**
 * Language translation
 */
class Lang {
    /**
     * Store
     * @private
     * @member {{[index: string]: ILang}}
     */
    static _store = {};
    /**
     * Lang instance
     * @private
     * @member {Lang|null}
     */
    static _instance = null;
    /**
     * the default lang
     * @private
     * @member {ILang}
     */
    _defaultLang;
    /**
     * current lang
     * @private
     * @member {ILang}
     */
    _lang;
    /**
     * init
     * @param {ILang[]} langs
     */
    static init(langs) {
        for (const lang of langs) {
            Lang.addStore(lang);
        }
    }
    /**
     * Set the current selected lang
     * @param {string} lang
     */
    static setStoreLangSelect(lang) {
        try {
            localStorage.setItem('k_lang', lang);
        }
        catch (e) {
            // localStorage may be unavailable (private mode, blocked origin) — ignore.
        }
    }
    /**
     * Return the current selected lang
     * @returns {string|null}
     */
    static getStoreLangSelect() {
        try {
            return localStorage.getItem('k_lang');
        }
        catch (e) {
            return null;
        }
    }
    /**
     * Add a lang define
     * @param {ILang} alang
     */
    static addStore(alang) {
        Lang._store[alang.getClassName()] = alang;
    }
    /**
     * Return the Lang object instance
     * @param {string|null} langPack
     * @returns {Lang}
     */
    static i(langPack = null) {
        if (Lang._instance) {
            return Lang._instance;
        }
        let lp = langPack;
        if (!lp) {
            lp = 'Lang_EN';
        }
        Lang._instance = new Lang(lp);
        return Lang._instance;
    }
    /**
     * Use a stored language (by class name) as the current one; true when it is in the store
     * @param {string} className
     * @returns {boolean}
     */
    static use(className) {
        const lang = Lang._store[className];
        if (lang === undefined) {
            return false;
        }
        Lang.i().setCurrentLang(lang);
        return true;
    }
    /**
     * Return the stored languages
     * @returns {ILang[]}
     */
    static getStore() {
        return Object.values(Lang._store);
    }
    /**
     * Translate a source text (English) into the current language, with sprintf params (%s, %d)
     * @param {string} text
     * @param {(string|number)[]} params
     * @returns {string}
     */
    static t(text, ...params) {
        const translated = Lang.i().l(text);
        return params.length === 0 ? translated : (0, sprintf_js_1.sprintf)(translated, ...params);
    }
    /**
     * Return the current language (null before a language is set)
     * @returns {ILang|null}
     */
    getCurrentLang() {
        return this._lang ?? null;
    }
    /**
     * Constructor
     * @param {string} langPack
     * @param {string} defaultLangPack
     */
    constructor(langPack, defaultLangPack = 'Lang_EN') {
        this._defaultLang = Lang._store[defaultLangPack];
        this._lang = Lang._store[langPack];
    }
    /**
     * Set the current language
     * @param {ILang} alang
     */
    setCurrentLang(alang) {
        this._lang = alang;
    }
    /**
     * Translate a string
     * @param {string} content
     * @returns {string}
     */
    l(content) {
        let rcontent = null;
        if (this._lang) {
            rcontent = this._lang.l(content);
        }
        const defaultLang = this._defaultLang ?? Lang._store['Lang_EN'];
        if (!rcontent && defaultLang) {
            rcontent = defaultLang.l(content);
        }
        if (rcontent) {
            return rcontent;
        }
        return content;
    }
    /**
     * lAll - Translate all elements to the current selected lang
     * @param {JQuery|HTMLElement} aElement - Start by element or body element
     */
    lAll(aElement) {
        const eElement = aElement === undefined ? jQuery('body') : jQuery(aElement);
        eElement.find('[lang="1"]').each((_index, element) => {
            const attrLangValue = jQuery(element).attr('lang-value');
            if (attrLangValue) {
                // check is simple text or multi text ------------------------------------------------------------------
                let newText;
                if (attrLangValue.indexOf('$') >= 0) {
                    newText = attrLangValue;
                    const matches = [...attrLangValue.matchAll(/\$(.*?)\$/g)];
                    const results = matches.map((m) => m[1]);
                    for (const part of results) {
                        const newTextPart = this.l(part);
                        newText = newText.replaceAll(`$${part}$`, newTextPart);
                    }
                }
                else {
                    newText = this.l(attrLangValue);
                }
                // replace params --------------------------------------------------------------------------------------
                const data = jQuery(element).data('lang_params');
                if (data) {
                    newText = (0, sprintf_js_1.sprintf)(newText, ...data);
                }
                jQuery(element).empty().append(newText);
            }
        });
    }
}
exports.Lang = Lang;
