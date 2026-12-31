"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LangPack = void 0;
/**
 * LangPack - an ILang from dictionaries (source text -> translation), so a library and an app can each bring theirs:
 * `new LangPack({className: 'Lang_DE', ..., texts: [BAMBOOO_TEXTS_DE, APP_TEXTS_DE]})`. A pack without texts (English)
 * keeps the source texts.
 */
class LangPack {
    /**
     * options
     * @protected
     * @member {LangPackOptions}
     */
    _options;
    /**
     * merged texts
     * @protected
     * @member {Map<string, string>}
     */
    _texts = new Map();
    /**
     * Constructor
     * @param {LangPackOptions} options
     */
    constructor(options) {
        this._options = options;
        for (const texts of options.texts ?? []) {
            this.addTexts(texts);
        }
    }
    /**
     * Add a dictionary (overrides existing entries)
     * @param {Record<string, string>} texts
     */
    addTexts(texts) {
        for (const [source, translation] of Object.entries(texts)) {
            this._texts.set(source, translation);
        }
    }
    /**
     * Has a translation
     * @param {string} source
     * @returns {boolean}
     */
    has(source) {
        return this._texts.has(source);
    }
    getClassName() {
        return this._options.className;
    }
    getLangCode() {
        return this._options.langCode;
    }
    getLangTitle() {
        return this._options.title;
    }
    getCountryCode() {
        return this._options.countryCode;
    }
    l(content) {
        return this._texts.get(content) ?? null;
    }
}
exports.LangPack = LangPack;
