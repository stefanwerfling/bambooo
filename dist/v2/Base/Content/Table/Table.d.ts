import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Table style options
 */
export type TableStyleOptions = {
    striped?: boolean;
    hover?: boolean;
    nowrap?: boolean;
    head_fixed?: boolean;
};
/**
 * Table options
 */
export type TableOptions = WidgetOptions & TableStyleOptions & {
    head?: ComponentContent | ComponentContent[];
    body?: ComponentContent | ComponentContent[];
    foot?: ComponentContent | ComponentContent[];
};
/**
 * Table object
 */
export declare class Table extends Widget {
    /**
     * thead
     * @protected
     * @member {JQuery<HTMLTableSectionElement>}
     */
    protected _thead: JQuery<HTMLTableSectionElement>;
    /**
     * tbody
     * @protected
     * @member {JQuery<HTMLTableSectionElement>}
     */
    protected _tbody: JQuery<HTMLTableSectionElement>;
    /**
     * tfoot
     * @protected
     * @member {JQuery<HTMLTableSectionElement>|null}
     */
    protected _tfoot: JQuery<HTMLTableSectionElement> | null;
    /**
     * Constructor
     * @param {TableOptions} opt
     */
    constructor(opt?: TableOptions);
    /**
     * Toggle a class based on a boolean
     * @param {string} aclass
     * @param {boolean} on
     * @protected
     */
    protected _boolClass(aclass: string, on: boolean): void;
    /**
     * Set table style striped
     * @param {boolean} striped
     */
    setStyleStriped(striped: boolean): void;
    /**
     * Set table style hover
     * @param {boolean} hover
     */
    setStyleHover(hover: boolean): void;
    /**
     * Set table style Text-No-Wrap
     * @param {boolean} noWrap
     */
    setStyleTextNoWrap(noWrap: boolean): void;
    /**
     * Set table fixed head
     * @param {boolean} fixed
     */
    setHeadFixed(fixed: boolean): void;
    /**
     * getThead
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getThead(): JQuery<HTMLTableSectionElement>;
    /**
     * getTbody
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getTbody(): JQuery<HTMLTableSectionElement>;
    /**
     * getFoot
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getFoot(): JQuery<HTMLTableSectionElement>;
}
