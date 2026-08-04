import { Content } from '../Content';
import { ContentWrapper } from '../ContentWrapper';
/**
 * ContentRowClass
 */
export declare enum ContentRowClass {
    none = "",
    mb2 = "mb-2"
}
/**
 * ContentRow
 */
export declare class ContentRow {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * Constructor
     * @param {Content|ContentWrapper|JQuery} content
     * @param {ContentRowClass} rowclass
     */
    constructor(content: Content | ContentWrapper | JQuery, rowclass?: ContentRowClass);
    /**
     * getElement
     * @returns {JQuery}
     */
    getElement(): JQuery;
}
