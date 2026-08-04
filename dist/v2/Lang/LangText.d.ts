import { Component } from '../Base/Component';
import { Widget, WidgetOptions } from '../Base/Widget';
/**
 * LangTextDefaultClickFn
 */
export type LangTextDefaultClickFn = (langText: LangText) => void;
/**
 * LangText options
 */
export type LangTextOptions = WidgetOptions & {
    text: string;
    onClick?: LangTextDefaultClickFn;
};
/**
 * LangText object
 */
export declare class LangText extends Widget {
    /**
     * Constructor
     * @param {LangTextOptions} opt
     */
    constructor(opt: LangTextOptions);
    /**
     * addLangText
     * @param {Component|JQuery} element
     * @param {LangText|string} atext
     */
    static addLangText(element: Component | JQuery, atext: LangText | string): void;
    /**
     * setOnClickFn
     * @param {LangTextDefaultClickFn} onClick
     */
    setOnClickFn(onClick: LangTextDefaultClickFn): void;
    /**
     * Return the text but translated
     * @returns {string}
     */
    getTranslatedText(): string;
    /**
     * Return the original text
     * @returns {string}
     */
    getOriginalText(): string;
}
