import { ILang } from './ILang';
/**
 * LangPack options
 */
export type LangPackOptions = {
    /**
     * class name the store and Lang.use() know it by, e.g. Lang_DE
     */
    className: string;
    /**
     * language code, e.g. de
     */
    langCode: string;
    /**
     * title, e.g. Deutsch
     */
    title: string;
    /**
     * country code (flag), e.g. DE
     */
    countryCode: string;
    /**
     * dictionaries source text (English) -> translation; later ones win
     */
    texts?: Readonly<Record<string, string>>[];
};
/**
 * LangPack - an ILang from dictionaries (source text -> translation), so a library and an app can each bring theirs:
 * `new LangPack({className: 'Lang_DE', ..., texts: [BAMBOOO_TEXTS_DE, APP_TEXTS_DE]})`. A pack without texts (English)
 * keeps the source texts.
 */
export declare class LangPack implements ILang {
    /**
     * options
     * @protected
     * @member {LangPackOptions}
     */
    protected _options: LangPackOptions;
    /**
     * merged texts
     * @protected
     * @member {Map<string, string>}
     */
    protected _texts: Map<string, string>;
    /**
     * Constructor
     * @param {LangPackOptions} options
     */
    constructor(options: LangPackOptions);
    /**
     * Add a dictionary (overrides existing entries)
     * @param {Record<string, string>} texts
     */
    addTexts(texts: Readonly<Record<string, string>>): void;
    /**
     * Has a translation
     * @param {string} source
     * @returns {boolean}
     */
    has(source: string): boolean;
    getClassName(): string;
    getLangCode(): string;
    getLangTitle(): string;
    getCountryCode(): string;
    l(content: string): string | null;
}
