import {Component, ComponentContent} from './Component';

/**
 * ColumnContent (stacks content with <br> separators)
 */
export class ColumnContent {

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
    public constructor(elements?: ComponentContent[], toElement?: JQuery) {
        if (toElement) {
            this._element = toElement;
        } else {
            this._element = jQuery<HTMLSpanElement>('<span />');
        }

        if (elements) {
            for (const telement of elements) {
                this.add(telement);
            }
        }
    }

    /**
     * Return the element
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._element;
    }

    /**
     * add
     * @param {ComponentContent} element
     */
    public add(element: ComponentContent): void {
        if (!Component.isEmpty(this._element)) {
            this._element.append('<br>');
        }

        Component.appendContentTo(this._element, element);
    }

}
