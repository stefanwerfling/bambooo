import {sprintf} from 'sprintf-js';
import {ILang} from './ILang';

/**
 * Language translation
 */
export class Lang {

    /**
     * Store
     * @private
     * @member {{[index: string]: ILang}}
     */
    private static _store: {[index: string]: ILang} = {};

    /**
     * Lang instance
     * @private
     * @member {Lang|null}
     */
    private static _instance: Lang|null = null;

    /**
     * the default lang
     * @private
     * @member {ILang}
     */
    private _defaultLang: ILang;

    /**
     * current lang
     * @private
     * @member {ILang}
     */
    private _lang: ILang;

    /**
     * init
     * @param {ILang[]} langs
     */
    public static init(langs: ILang[]): void {
        for (const lang of langs) {
            Lang.addStore(lang);
        }
    }

    /**
     * Set the current selected lang
     * @param {string} lang
     */
    public static setStoreLangSelect(lang: string): void {
        try {
            localStorage.setItem('k_lang', lang);
        } catch (e) {
            // localStorage may be unavailable (private mode, blocked origin) — ignore.
        }
    }

    /**
     * Return the current selected lang
     * @returns {string|null}
     */
    public static getStoreLangSelect(): string|null {
        try {
            return localStorage.getItem('k_lang');
        } catch (e) {
            return null;
        }
    }

    /**
     * Add a lang define
     * @param {ILang} alang
     */
    public static addStore(alang: ILang): void {
        Lang._store[alang.getClassName()] = alang;
    }

    /**
     * Return the Lang object instance
     * @param {string|null} langPack
     * @returns {Lang}
     */
    public static i(langPack: string|null = null): Lang {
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
    public static use(className: string): boolean {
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
    public static getStore(): ILang[] {
        return Object.values(Lang._store);
    }

    /**
     * Translate a source text (English) into the current language, with sprintf params (%s, %d)
     * @param {string} text
     * @param {(string|number)[]} params
     * @returns {string}
     */
    public static t(text: string, ...params: (string|number)[]): string {
        const translated = Lang.i().l(text);

        return params.length === 0 ? translated : sprintf(translated, ...params);
    }

    /**
     * Return the current language (null before a language is set)
     * @returns {ILang|null}
     */
    public getCurrentLang(): ILang|null {
        return this._lang ?? null;
    }

    /**
     * Constructor
     * @param {string} langPack
     * @param {string} defaultLangPack
     */
    public constructor(langPack: string, defaultLangPack: string = 'Lang_EN') {
        this._defaultLang = Lang._store[defaultLangPack];
        this._lang = Lang._store[langPack];
    }

    /**
     * Set the current language
     * @param {ILang} alang
     */
    public setCurrentLang(alang: ILang): void {
        this._lang = alang;
    }

    /**
     * Translate a string
     * @param {string} content
     * @returns {string}
     */
    public l(content: string): string {
        let rcontent: string|null = null;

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
    public lAll(aElement?: JQuery|HTMLElement): void {
        const eElement: JQuery = aElement === undefined ? jQuery('body') : jQuery(aElement as HTMLElement);

        eElement.find('[lang="1"]').each((_index: number, element: HTMLElement): void => {
            const attrLangValue = jQuery(element).attr('lang-value');

            if (attrLangValue) {
                // check is simple text or multi text ------------------------------------------------------------------
                let newText: string;

                if (attrLangValue.indexOf('$') >= 0) {
                    newText = attrLangValue;

                    const matches = [...attrLangValue.matchAll(/\$(.*?)\$/g)];
                    const results = matches.map((m): string => m[1]);

                    for (const part of results) {
                        const newTextPart = this.l(part);

                        newText = newText.replaceAll(`$${part}$`, newTextPart);
                    }
                } else {
                    newText = this.l(attrLangValue);
                }

                // replace params --------------------------------------------------------------------------------------
                const data = jQuery(element).data('lang_params') as (string|number)[];

                if (data) {
                    newText = sprintf(newText, ...data);
                }

                jQuery(element).empty().append(newText);
            }
        });
    }

}
