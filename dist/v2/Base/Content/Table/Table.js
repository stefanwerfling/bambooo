"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Table object
 */
class Table extends Widget_1.Widget {
    /**
     * thead
     * @protected
     * @member {JQuery<HTMLTableSectionElement>}
     */
    _thead;
    /**
     * tbody
     * @protected
     * @member {JQuery<HTMLTableSectionElement>}
     */
    _tbody;
    /**
     * tfoot
     * @protected
     * @member {JQuery<HTMLTableSectionElement>|null}
     */
    _tfoot = null;
    /**
     * Constructor
     * @param {TableOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<table/>');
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
        this._thead = jQuery('<thead />').appendTo(this._element);
        this._tbody = jQuery('<tbody />').appendTo(this._element);
        if (options.head !== undefined) {
            Component_1.Component.appendContentTo(this._thead, options.head);
        }
        if (options.body !== undefined) {
            Component_1.Component.appendContentTo(this._tbody, options.body);
        }
        if (options.foot !== undefined) {
            Component_1.Component.appendContentTo(this.getFoot(), options.foot);
        }
    }
    /**
     * Toggle a class based on a boolean
     * @param {string} aclass
     * @param {boolean} on
     * @protected
     */
    _boolClass(aclass, on) {
        if (on) {
            this._element.addClass(aclass);
        }
        else {
            this._element.removeClass(aclass);
        }
    }
    /**
     * Set table style striped
     * @param {boolean} striped
     */
    setStyleStriped(striped) {
        this._boolClass('table-striped', striped);
    }
    /**
     * Set table style hover
     * @param {boolean} hover
     */
    setStyleHover(hover) {
        this._boolClass('table-hover', hover);
    }
    /**
     * Set table style Text-No-Wrap
     * @param {boolean} noWrap
     */
    setStyleTextNoWrap(noWrap) {
        this._boolClass('text-nowrap', noWrap);
    }
    /**
     * Set table fixed head
     * @param {boolean} fixed
     */
    setHeadFixed(fixed) {
        this._boolClass('table-head-fixed', fixed);
    }
    /**
     * getThead
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getThead() {
        return this._thead;
    }
    /**
     * getTbody
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getTbody() {
        return this._tbody;
    }
    /**
     * getFoot
     * @returns {JQuery<HTMLTableSectionElement>}
     */
    getFoot() {
        if (this._tfoot === null) {
            this._tfoot = jQuery('<tfoot />').appendTo(this._element);
        }
        return this._tfoot;
    }
}
exports.Table = Table;
