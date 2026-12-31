import { ILang } from './ILang';
/**
 * Language translation
 */
export declare class Lang {
    /**
     * Store
     * @private
     * @member {{[index: string]: ILang}}
     */
    private static _store;
    /**
     * Lang instance
     * @private
     * @member {Lang|null}
     */
    private static _instance;
    /**
     * the default lang
     * @private
     * @member {ILang}
     */
    private _defaultLang;
    /**
     * current lang
     * @private
     * @member {ILang}
     */
    private _lang;
    /**
     * init
     * @param {ILang[]} langs
     */
    static init(langs: ILang[]): void;
    /**
     * Set the current selected lang
     * @param {string} lang
     */
    static setStoreLangSelect(lang: string): void;
    /**
     * Return the current selected lang
     * @returns {string|null}
     */
    static getStoreLangSelect(): string | null;
    /**
     * Add a lang define
     * @param {ILang} alang
     */
    static addStore(alang: ILang): void;
    /**
     * Return the Lang object instance
     * @param {string|null} langPack
     * @returns {Lang}
     */
    static i(langPack?: string | null): Lang;
    /**
     * Use a stored language (by class name) as the current one; true when it is in the store
     * @param {string} className
     * @returns {boolean}
     */
    static use(className: string): boolean;
    /**
     * Return the stored languages
     * @returns {ILang[]}
     */
    static getStore(): ILang[];
    /**
     * Translate a source text (English) into the current language, with sprintf params (%s, %d)
     * @param {string} text
     * @param {(string|number)[]} params
     * @returns {string}
     */
    static t(text: string, ...params: (string | number)[]): string;
    /**
     * Return the current language (null before a language is set)
     * @returns {ILang|null}
     */
    getCurrentLang(): ILang | null;
    /**
     * Constructor
     * @param {string} langPack
     * @param {string} defaultLangPack
     */
    constructor(langPack: string, defaultLangPack?: string);
    /**
     * Set the current language
     * @param {ILang} alang
     */
    setCurrentLang(alang: ILang): void;
    /**
     * Translate a string
     * @param {string} content
     * @returns {string}
     */
    l(content: string): string;
    /**
     * lAll - Translate all elements to the current selected lang
     * @param {JQuery|HTMLElement} aElement - Start by element or body element
     */
    lAll(aElement?: JQuery | HTMLElement): void;
}
