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
