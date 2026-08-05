import { ComponentContent } from './Component';
/**
 * Content header
 */
export declare class ContentHeader {
    /**
     * Element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * Title
     * @protected
     * @member {ComponentContent}
     */
    protected _title: ComponentContent;
    /**
     * Constructor
     * @param {JQuery} element
     * @param {ComponentContent} title
     */
    constructor(element?: JQuery, title?: ComponentContent);
    /**
     * Return the element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * Set the title
     * @param {ComponentContent} title
     */
    setTitle(title: ComponentContent): void;
    /**
     * Return the content header title
     * @returns {ComponentContent}
     */
    getTitle(): ComponentContent;
}
