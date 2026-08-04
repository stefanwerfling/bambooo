import {Component} from '../../Component';

/**
 * Sort order enum
 */
export enum SortOrder {
    NONE = '',
    ASC = 'asc',
    DESC = 'desc'
}

/**
 * Sorting column helper
 */
export class SortingColumn {

    /**
     * All sorting classes
     * @member {string}
     */
    public static CLASSES = 'bambooo_sorting bambooo_sorting_desc bambooo_sorting_asc';

    /**
     * Replace the sorting classes on an element
     * @param {Component} element
     * @param {string} add
     * @protected
     */
    protected static _setClass(element: Component, add: string): void {
        element.getElement().removeClass(SortingColumn.CLASSES).addClass(add);
    }

    /**
     * change sorting event click, return new sort key
     * @param {Component} element
     * @param {SortOrder|string} currentOrder
     * @returns {SortOrder|string}
     */
    public static changeSort(element: Component, currentOrder: SortOrder|string): SortOrder|string {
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
    public static initSort(element: Component, initOrder: SortOrder|string = SortOrder.NONE): SortOrder|string {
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
