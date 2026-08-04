import {Component} from '../Base/Component';
import {Widget, WidgetOptions} from '../Base/Widget';
import {Lang} from './Lang';

/**
 * LangTextDefaultClickFn
 */
// eslint-disable-next-line no-use-before-define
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
export class LangText extends Widget {

    /**
     * Constructor
     * @param {LangTextOptions} opt
     */
    public constructor(opt: LangTextOptions) {
        const options: LangTextOptions = opt;

        options.element = jQuery<HTMLSpanElement>('<span />');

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
    public static addLangText(element: Component|JQuery, atext: LangText|string): void {
        const telement = element instanceof Component ? element.getElement() : element;

        if (atext instanceof LangText) {
            telement.empty().append(atext.getElement());
        } else {
            telement.empty().append(atext);
        }
    }

    /**
     * setOnClickFn
     * @param {LangTextDefaultClickFn} onClick
     */
    public setOnClickFn(onClick: LangTextDefaultClickFn): void {
        this._element.off('click').on('click', (): void => {
            onClick(this);
        });
    }

    /**
     * Return the text but translated
     * @returns {string}
     */
    public getTranslatedText(): string {
        const text = this._element.attr('lang-value');

        if (text) {
            return Lang.i().l(text);
        }

        return '';
    }

    /**
     * Return the original text
     * @returns {string}
     */
    public getOriginalText(): string {
        const text = this._element.attr('lang-value');

        if (text) {
            return text;
        }

        return '';
    }

}
