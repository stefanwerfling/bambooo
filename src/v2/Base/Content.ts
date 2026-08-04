/**
 * Content (adopts the AdminLTE .content-wrapper and adds a container-fluid)
 */
export class Content {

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
    public constructor(element?: JQuery) {
        if (element) {
            this._element = element;
        } else {
            this._element = jQuery<HTMLElement>('.content-wrapper');
        }

        if (this._element.length === 0) {
            throw Error('content element not found!');
        }

        this._contentFluidElement = jQuery<HTMLDivElement>('<div class="container-fluid"/>').appendTo(this._element);
    }

    /**
     * Return the element
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._element;
    }

    /**
     * getContentFluidElement
     * @returns {JQuery<HTMLDivElement>}
     */
    public getContentFluidElement(): JQuery<HTMLDivElement> {
        return this._contentFluidElement;
    }

    /**
     * empty
     */
    public empty(): void {
        this._contentFluidElement.empty();
    }

}
