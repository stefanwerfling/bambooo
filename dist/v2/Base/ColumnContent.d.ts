import { ComponentContent } from './Component';
/**
 * ColumnContent (stacks content with <br> separators)
 */
export declare class ColumnContent {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * Constructor
     * @param {ComponentContent[]} elements
     * @param {JQuery} toElement
     */
    constructor(elements?: ComponentContent[], toElement?: JQuery);
    /**
     * Return the element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * add
     * @param {ComponentContent} element
     */
    add(element: ComponentContent): void;
}
