"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LangText = void 0;
const Component_1 = require("../Base/Component");
const Widget_1 = require("../Base/Widget");
const Lang_1 = require("./Lang");
/**
 * LangText object
 */
class LangText extends Widget_1.Widget {
    /**
     * Constructor
     * @param {LangTextOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<span />');
        super(options);
        this._element.attr('lang', '1');
        this._element.attr('lang-value', options.text);
        this._element.append(options.text);
        if (options.onClick) {
            this.setOnClickFn(options.onClick);
        }
    }
    /**
     * addLangText
     * @param {Component|JQuery} element
     * @param {LangText|string} atext
     */
    static addLangText(element, atext) {
        const telement = element instanceof Component_1.Component ? element.getElement() : element;
        if (atext instanceof LangText) {
            telement.empty().append(atext.getElement());
        }
        else {
            telement.empty().append(atext);
        }
    }
    /**
     * setOnClickFn
     * @param {LangTextDefaultClickFn} onClick
     */
    setOnClickFn(onClick) {
        this._element.off('click').on('click', () => {
            onClick(this);
        });
    }
    /**
     * Return the text but translated
     * @returns {string}
     */
    getTranslatedText() {
        const text = this._element.attr('lang-value');
        if (text) {
            return Lang_1.Lang.i().l(text);
        }
        return '';
    }
    /**
     * Return the original text
     * @returns {string}
     */
    getOriginalText() {
        const text = this._element.attr('lang-value');
        if (text) {
            return text;
        }
        return '';
    }
}
exports.LangText = LangText;
