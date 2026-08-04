import { Component } from '../../Component';
/**
 * Sort order enum
 */
export declare enum SortOrder {
    NONE = "",
    ASC = "asc",
    DESC = "desc"
}
/**
 * Sorting column helper
 */
export declare class SortingColumn {
    /**
     * All sorting classes
     * @member {string}
     */
    static CLASSES: string;
    /**
     * Replace the sorting classes on an element
     * @param {Component} element
     * @param {string} add
     * @protected
     */
    protected static _setClass(element: Component, add: string): void;
    /**
     * change sorting event click, return new sort key
     * @param {Component} element
     * @param {SortOrder|string} currentOrder
     * @returns {SortOrder|string}
     */
    static changeSort(element: Component, currentOrder: SortOrder | string): SortOrder | string;
    /**
     * init sorting
     * @param {Component} element
     * @param {SortOrder|string} initOrder
     * @returns {SortOrder|string}
     */
    static initSort(element: Component, initOrder?: SortOrder | string): SortOrder | string;
}
