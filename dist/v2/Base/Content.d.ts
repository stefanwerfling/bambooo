/**
 * Content (adopts the AdminLTE .content-wrapper and adds a container-fluid)
 */
export declare class Content {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * content fluid element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _contentFluidElement: JQuery<HTMLDivElement>;
    /**
     * Constructor
     * @param {JQuery} element
     */
    constructor(element?: JQuery);
    /**
     * Return the element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * getContentFluidElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getContentFluidElement(): JQuery<HTMLDivElement>;
    /**
     * empty
     */
    empty(): void;
}
