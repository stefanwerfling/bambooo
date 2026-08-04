"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SortingColumn = exports.SortOrder = void 0;
/**
 * Sort order enum
 */
var SortOrder;
(function (SortOrder) {
    SortOrder["NONE"] = "";
    SortOrder["ASC"] = "asc";
    SortOrder["DESC"] = "desc";
})(SortOrder || (exports.SortOrder = SortOrder = {}));
/**
 * Sorting column helper
 */
class SortingColumn {
    /**
     * All sorting classes
     * @member {string}
     */
    static CLASSES = 'bambooo_sorting bambooo_sorting_desc bambooo_sorting_asc';
    /**
     * Replace the sorting classes on an element
     * @param {Component} element
     * @param {string} add
     * @protected
     */
    static _setClass(element, add) {
        element.getElement().removeClass(SortingColumn.CLASSES).addClass(add);
    }
    /**
     * change sorting event click, return new sort key
     * @param {Component} element
     * @param {SortOrder|string} currentOrder
     * @returns {SortOrder|string}
     */
    static changeSort(element, currentOrder) {
        switch (currentOrder) {
            case SortOrder.ASC:
                SortingColumn._setClass(element, 'bambooo_sorting bambooo_sorting_desc');
                return SortOrder.DESC;
            case SortOrder.DESC:
                SortingColumn._setClass(element, 'bambooo_sorting');
                return SortOrder.NONE;
            default:
                SortingColumn._setClass(element, 'bambooo_sorting bambooo_sorting_asc');
                return SortOrder.ASC;
        }
    }
    /**
     * init sorting
     * @param {Component} element
     * @param {SortOrder|string} initOrder
     * @returns {SortOrder|string}
     */
    static initSort(element, initOrder = SortOrder.NONE) {
        switch (initOrder) {
            case SortOrder.ASC:
                SortingColumn._setClass(element, 'bambooo_sorting bambooo_sorting_asc');
                return SortOrder.ASC;
            case SortOrder.DESC:
                SortingColumn._setClass(element, 'bambooo_sorting bambooo_sorting_desc');
                return SortOrder.DESC;
            default:
                SortingColumn._setClass(element, 'bambooo_sorting');
                return SortOrder.NONE;
        }
    }
}
exports.SortingColumn = SortingColumn;
