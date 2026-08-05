import {Component, ComponentContent} from './Component';

/**
 * Content header
 */
export class ContentHeader {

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
    protected _title: ComponentContent = '';

    /**
     * Constructor
     * @param {JQuery} element
     * @param {ComponentContent} title
     */
    public constructor(element?: JQuery, title?: ComponentContent) {
        if (element) {
            this._element = element;
        } else {
            this._element = jQuery('.app-content-header');
        }

        this._element.append(
            '      <div class="container-fluid">\n' +
            '        <div class="row mb-2">\n' +
            '          <div class="col-sm-6" id="ch_title">\n' +
            '          </div><!-- /.col -->\n' +
            '          <div class="col-sm-6">\n' +
            '          </div><!-- /.col -->\n' +
            '        </div><!-- /.row -->\n' +
            '      </div><!-- /.container-fluid -->'
        );

        if (title !== undefined) {
            this.setTitle(title);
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
     * Set the title
     * @param {ComponentContent} title
     */
    public setTitle(title: ComponentContent): void {
        this._title = title;

        const chTitle = this._element.find('#ch_title').empty();
        const h1 = jQuery('<h1 class="m-0"></h1>').appendTo(chTitle);

        Component.appendContentTo(h1, title);
    }

    /**
     * Return the content header title
     * @returns {ComponentContent}
     */
    public getTitle(): ComponentContent {
        return this._title;
    }

}
