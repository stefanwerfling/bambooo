import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';
import {CardToolAction, CardToolButton} from './CardToolButton';

/**
 * CardBodyType
 */
export enum CardBodyType {
    none = '',
    table = 'table-responsive p-0',
    profile = 'box-profile'
}

/**
 * CardType
 */
export enum CardType {
    none = '',
    primary = 'card-primary',
    success = 'card-success',
    warning = 'card-warning',
    danger = 'card-danger',
    info = 'card-info',
    secondary = 'card-secondary'
}

/**
 * CardLine
 */
export enum CardLine {
    none = '',
    outline = 'card-outline',
}

/**
 * CardShape
 */
export enum CardShape {
    none = '',
    row = 'card-row'
}

/**
 * Card options
 */
export type CardOptions = WidgetOptions & {
    bodyType?: CardBodyType;
    cardType?: CardType;
    cardLine?: CardLine;
    cardShape?: CardShape;
    title?: ComponentContent;
    tools?: ComponentContent|ComponentContent[];
    header?: ComponentContent|ComponentContent[];
    body?: ComponentContent|ComponentContent[];
    footer?: ComponentContent|ComponentContent[];

    /**
     * whether the card header is visible (false hides it)
     * @member {boolean}
     */
    headerVisible?: boolean;
};

/**
 * Card object
 */
export class Card extends Widget {

    /**
     * header element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _header: JQuery<HTMLDivElement>;

    /**
     * title element
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _title: JQuery<HTMLHeadingElement>;

    /**
     * tools element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _tools: JQuery<HTMLDivElement>;

    /**
     * body element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _body: JQuery<HTMLDivElement>;

    /**
     * footer element
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _footer: JQuery<HTMLDivElement>|null = null;

    /**
     * overlay element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _overlay: JQuery<HTMLDivElement>;

    /**
     * Constructor
     * @param {CardOptions} opt
     */
    public constructor(opt?: CardOptions) {
        let options: CardOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const bodyType = options.bodyType ?? CardBodyType.table;
        const cardType = options.cardType ?? CardType.none;
        const cardLine = options.cardLine ?? CardLine.none;
        const cardShape = options.cardShape ?? CardShape.none;

        const classes: string[] = ['card'];

        for (const value of [cardShape, cardType, cardLine]) {
            if (value !== '') {
                classes.push(value);
            }
        }

        options.class = classes.concat(options.class);

        super(options);

        this._header = jQuery<HTMLDivElement>('<div class="card-header"/>').appendTo(this._element);
        this._title = jQuery<HTMLHeadingElement>('<h3 class="card-title"/>').appendTo(this._header);
        this._tools = jQuery<HTMLDivElement>('<div class="card-tools"/>').appendTo(this._header);

        const bodyClass = bodyType === CardBodyType.none ? 'card-body' : `card-body ${bodyType}`;
        this._body = jQuery<HTMLDivElement>(`<div class="${bodyClass}" />`).appendTo(this._element);

        this._overlay = jQuery<HTMLDivElement>('<div class="overlay"><i class="fas fa-2x fa-sync-alt fa-spin"></i></div>').appendTo(this._element);

        this.hideLoading();

        if (options.title !== undefined) {
            this.setTitle(options.title);
        }

        if (options.tools !== undefined) {
            Component.appendContentTo(this._tools, options.tools);
        }

        if (options.header !== undefined) {
            Component.appendContentTo(this._header, options.header);
        }

        if (options.body !== undefined) {
            Component.appendContentTo(this._body, options.body);
        }

        if (options.footer !== undefined) {
            Component.appendContentTo(this.getFooterElement(), options.footer);
        }

        if (options.headerVisible === false) {
            this.hideHeader();
        }
    }

    /**
     * getMainElement
     * @returns {JQuery<HTMLDivElement>}
     */
    public getMainElement(): JQuery<HTMLDivElement> {
        return this._element as JQuery<HTMLDivElement>;
    }

    /**
     * setTitle
     * @param {string|JQuery} title
     */
    public setTitle(title: ComponentContent): void {
        Component.appendContentTo(this._title.empty(), title);
    }

    /**
     * getHeaderElement
     * @returns {JQuery<HTMLDivElement>}
     */
    public getHeaderElement(): JQuery<HTMLDivElement> {
        return this._header;
    }

    /**
     * getTitleElement
     * @returns {JQuery<HTMLHeadingElement>}
     */
    public getTitleElement(): JQuery<HTMLHeadingElement> {
        return this._title;
    }

    /**
     * getToolsElement
     * @returns {JQuery<HTMLDivElement>}
     */
    public getToolsElement(): JQuery<HTMLDivElement> {
        return this._tools;
    }

    /**
     * Add a collapse / maximize / remove tool button to the card header (wired
     * via AdminLTE 4's `data-lte-toggle`).
     * @param {CardToolAction} action
     * @param {string} title
     * @returns {CardToolButton}
     */
    public addToolButton(action: CardToolAction, title?: string): CardToolButton {
        const button = new CardToolButton({action, title});
        button.appendTo(this._tools);
        return button;
    }

    /**
     * getBodyElement
     * @returns {JQuery<HTMLDivElement>}
     */
    public getBodyElement(): JQuery<HTMLDivElement> {
        return this._body;
    }

    /**
     * emptyBody
     */
    public emptyBody(): void {
        this._body.empty();
    }

    /**
     * showLoading
     */
    public showLoading(): void {
        this._overlay.show();
    }

    /**
     * hideLoading
     */
    public hideLoading(): void {
        this._overlay.hide();
    }

    /**
     * hideHeader
     */
    public hideHeader(): void {
        this._header.hide();
    }

    /**
     * Return the footer element
     * @returns {JQuery<HTMLDivElement>}
     */
    public getFooterElement(): JQuery<HTMLDivElement> {
        if (this._footer === null) {
            this._footer = jQuery<HTMLDivElement>('<div class="card-footer"></div>').appendTo(this._element);
        }

        return this._footer;
    }

}
