import { Content } from './Content';
import { ContentHeader } from './ContentHeader';
/**
 * ContentWrapper
 */
export declare class ContentWrapper {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * content header
     * @protected
     * @member {ContentHeader}
     */
    protected _contentHeader: ContentHeader;
    /**
     * content
     * @protected
     * @member {Content}
     */
    protected _content: Content;
    /**
     * Constructor
     * @param {JQuery} element
     */
    constructor(element?: JQuery);
    /**
     * getElement
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * getContentHeader
     * @returns {ContentHeader}
     */
    getContentHeader(): ContentHeader;
    /**
     * getContent
     * @returns {Content}
     */
    getContent(): Content;
}
