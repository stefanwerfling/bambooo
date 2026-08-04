/**
 * Footer (adopts the AdminLTE .main-footer)
 */
export class Footer {

    /**
     * element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;

    /**
     * Constructor
     * @param {JQuery} element
     */
    public constructor(element?: JQuery) {
        if (element) {
            this._element = element;
        } else {
            this._element = jQuery('.main-footer');
        }

        if (this._element.length === 0) {
            throw Error('footer element not found!');
        }

        // Bootstrap 5: float-end (was float-right)
        jQuery(
            '<strong id="ccc_copyright"></strong>\n' +
            '    All rights reserved.\n' +
            '    <div class="float-end d-none d-sm-inline-block" id="ccc_version">\n' +
            '    </div>'
        ).appendTo(this._element);
    }

    /**
     * getElement
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._element;
    }

}
