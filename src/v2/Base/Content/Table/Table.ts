import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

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
    head?: ComponentContent|ComponentContent[];
    body?: ComponentContent|ComponentContent[];
    foot?: ComponentContent|ComponentContent[];
};

/**
 * Table object
 */
export class Table extends Widget {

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
    protected _tfoot: JQuery<HTMLTableSectionElement>|null = null;

    /**
     * Constructor
     * @param {TableOptions} opt
     */
    public constructor(opt?: TableOptions) {
        let options: TableOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLTableElement>('<table/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['table'].concat(options.class);

        super(options);

        this.setStyleHover(options.hover !== undefined ? options.hover : true);
        this.setStyleTextNoWrap(options.nowrap !== undefined ? options.nowrap : true);

        if (options.striped !== undefined) {
            this.setStyleStriped(options.striped);
        }

        if (options.head_fixed !== undefined) {
            this.setHeadFixed(options.head_fixed);
        }

        this._thead = jQuery<HTMLTableSectionElement>('<thead />').appendTo(this._element);
        this._tbody = jQuery<HTMLTableSectionElement>('<tbody />').appendTo(this._element);

        if (options.head !== undefined) {
            Component.appendContentTo(this._thead, options.head);
        }

        if (options.body !== undefined) {
            Component.appendContentTo(this._tbody, options.body);
        }

        if (options.foot !== undefined) {
            Component.appendContentTo(this.getFoot(), options.foot);
        }
    }

    /**
     * Toggle a class based on a boolean
     * @param {string} aclass
     * @param {boolean} on
     * @protected
     */
    protected _boolClass(aclass: string, on: boolean): void {
        if (on) {
            this._element.addClass(aclass);
        } else {
            this._element.removeClass(aclass);
        }
    }

    /**
     * Set table style striped
     * @param {boolean} striped
     */
    public setStyleStriped(striped: boolean): void {
        this._boolClass('table-striped', striped);
    }

    /**
     * Set table style hover
     * @param {boolean} hover
     */
    public setStyleHover(hover: boolean): void {
        this._boolClass('table-hover', hover);
    }

    /**
     * Set table style Text-No-Wrap
     * @param {boolean} noWrap
     */
    public setStyleTextNoWrap(noWrap: boolean): void {
        this._boolClass('text-nowrap', noWrap);
    }

    /**
     * Set table fixed head
     * @param {boolean} fixed
     */
    public setHeadFixed(fixed: boolean): void {
        this._boolClass('table-head-fixed', fixed);
    }

    /**
     * getThead
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    public getThead(): JQuery<HTMLTableSectionElement> {
        return this._thead;
    }

    /**
     * getTbody
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    public getTbody(): JQuery<HTMLTableSectionElement> {
        return this._tbody;
    }

    /**
     * getFoot
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    public getFoot(): JQuery<HTMLTableSectionElement> {
        if (this._tfoot === null) {
            this._tfoot = jQuery<HTMLTableSectionElement>('<tfoot />').appendTo(this._element);
        }

        return this._tfoot;
    }

}
