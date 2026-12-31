import {ILang} from './ILang';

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
export class LangPack implements ILang {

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
    protected _texts: Map<string, string> = new Map();

    /**
     * Constructor
     * @param {LangPackOptions} options
     */
    public constructor(options: LangPackOptions) {
        this._options = options;

        for (const texts of options.texts ?? []) {
            this.addTexts(texts);
        }
    }

    /**
     * Add a dictionary (overrides existing entries)
     * @param {Record<string, string>} texts
     */
    public addTexts(texts: Readonly<Record<string, string>>): void {
        for (const [source, translation] of Object.entries(texts)) {
            this._texts.set(source, translation);
        }
    }

    /**
     * Has a translation
     * @param {string} source
     * @returns {boolean}
     */
    public has(source: string): boolean {
        return this._texts.has(source);
    }

    public getClassName(): string {
        return this._options.className;
    }

    public getLangCode(): string {
        return this._options.langCode;
    }

    public getLangTitle(): string {
        return this._options.title;
    }

    public getCountryCode(): string {
        return this._options.countryCode;
    }

    public l(content: string): string|null {
        return this._texts.get(content) ?? null;
    }

}
