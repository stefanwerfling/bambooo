import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
import Event = JQuery.Event;
/**
 * NavTabElements
 */
export type NavTabElements = {
    id: string;
    tab: JQuery<HTMLLIElement>;
    title: JQuery<HTMLAnchorElement>;
    body: JQuery<HTMLDivElement>;
};
/**
 * NavTabOnLoad
 */
export type NavTabOnLoad = (event: Event, ui: {
    tab: JQuery;
    panel: JQuery;
}) => void;
/**
 * A tab definition for the NavTab constructor
 */
export type NavTabDefinition = {
    title: ComponentContent;
    id?: string;
    content?: ComponentContent | ComponentContent[];
};
/**
 * NavTab options
 */
export type NavTabOptions = WidgetOptions & {
    navId?: string;
    tabs?: NavTabDefinition[];
    /**
     * on load event
     * @member {NavTabOnLoad}
     */
    onLoad?: NavTabOnLoad;
    /**
     * index of the tab to select initially
     * @member {number}
     */
    selectedTab?: number;
};
/**
 * NavTab object
 */
export declare class NavTab extends Widget {
    /**
     * nav
     * @protected
     * @member {JQuery<HTMLUListElement>}
     */
    protected _nav: JQuery<HTMLUListElement>;
    /**
     * body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _body: JQuery<HTMLDivElement>;
    /**
     * tab ids
     * @protected
     * @member {string[]}
     */
    protected _tabIds: string[];
    /**
     * The created tab elements, kept so tab switching can operate on the
     * stored jQuery references instead of resolving global `#id` selectors.
     * The latter breaks when two NavTab instances live in the DOM at once
     * with colliding ids (e.g. a modal re-created on every open) — Bootstrap
     * would then toggle the first (often hidden) match.
     * @protected
     * @member {NavTabElements[]}
     */
    protected _elements: NavTabElements[];
    /**
     * Constructor
     * @param {NavTabOptions} opt
     */
    constructor(opt?: NavTabOptions);
    /**
     * addTab
     * @param {string|JQuery} title
     * @param {string} id
     * @returns {NavTabElements}
     */
    addTab(title: ComponentContent, id?: string): NavTabElements;
    /**
     * Activate a tab (and its panel) using the stored element references, so
     * the switch is scoped to this NavTab instance and immune to colliding
     * `#id`s elsewhere in the document.
     * @param {NavTabElements} element
     * @protected
     */
    protected _activate(element: NavTabElements): void;
    /**
     * setTabSelect
     * @param {number} index
     */
    setTabSelect(index: number): void;
    /**
     * Set on load
     * @param {NavTabOnLoad} onload
     */
    setOnLoad(onload: NavTabOnLoad): void;
    /**
     * hide
     */
    hide(): void;
    /**
     * show
     */
    show(): void;
}
