import {Content} from '../Content';
import {ContentWrapper} from '../ContentWrapper';

/**
 * ContentRowClass
 */
export enum ContentRowClass {
    none = '',
    mb2 = 'mb-2'
}

/**
 * ContentRow
 */
export class ContentRow {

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
    public constructor(content: Content|ContentWrapper|JQuery, rowclass?: ContentRowClass) {
        let target: JQuery;

        if (content instanceof ContentWrapper) {
            target = content.getContent().getContentFluidElement();
        } else if (content instanceof Content) {
            target = content.getContentFluidElement();
        } else {
            target = content;
        }

        this._element = jQuery<HTMLDivElement>('<div class="row" />').appendTo(target);

        if (rowclass) {
            this._element.addClass(`${rowclass}`);
        }
    }

    /**
     * getElement
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._element;
    }

}
