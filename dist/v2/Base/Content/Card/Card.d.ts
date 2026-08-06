import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
import { CardToolAction, CardToolButton } from './CardToolButton';
/**
 * CardBodyType
 */
export declare enum CardBodyType {
    none = "",
    table = "table-responsive p-0",
    profile = "box-profile"
}
/**
 * CardType
 */
export declare enum CardType {
    none = "",
    primary = "card-primary",
    success = "card-success",
    warning = "card-warning",
    danger = "card-danger",
    info = "card-info",
    secondary = "card-secondary"
}
/**
 * CardLine
 */
export declare enum CardLine {
    none = "",
    outline = "card-outline"
}
/**
 * CardShape
 */
export declare enum CardShape {
    none = "",
    row = "card-row"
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
    tools?: ComponentContent | ComponentContent[];
    header?: ComponentContent | ComponentContent[];
    body?: ComponentContent | ComponentContent[];
    footer?: ComponentContent | ComponentContent[];
    /**
     * whether the card header is visible (false hides it)
     * @member {boolean}
     */
    headerVisible?: boolean;
};
/**
 * Card object
 */
export declare class Card extends Widget {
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
    protected _footer: JQuery<HTMLDivElement> | null;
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
    constructor(opt?: CardOptions);
    /**
     * getMainElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getMainElement(): JQuery<HTMLDivElement>;
    /**
     * setTitle
     * @param {string|JQuery} title
     */
    setTitle(title: ComponentContent): void;
    /**
     * getHeaderElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getHeaderElement(): JQuery<HTMLDivElement>;
    /**
     * getTitleElement
     * @returns {JQuery<HTMLHeadingElement>}
     */
    getTitleElement(): JQuery<HTMLHeadingElement>;
    /**
     * getToolsElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getToolsElement(): JQuery<HTMLDivElement>;
    /**
     * Add a collapse / maximize / remove tool button to the card header (wired
     * via AdminLTE 4's `data-lte-toggle`).
     * @param {CardToolAction} action
     * @param {string} title
     * @returns {CardToolButton}
     */
    addToolButton(action: CardToolAction, title?: string): CardToolButton;
    /**
     * getBodyElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getBodyElement(): JQuery<HTMLDivElement>;
    /**
     * emptyBody
     */
    emptyBody(): void;
    /**
     * showLoading
     */
    showLoading(): void;
    /**
     * hideLoading
     */
    hideLoading(): void;
    /**
     * hideHeader
     */
    hideHeader(): void;
    /**
     * Return the footer element
     * @returns {JQuery<HTMLDivElement>}
     */
    getFooterElement(): JQuery<HTMLDivElement>;
}
