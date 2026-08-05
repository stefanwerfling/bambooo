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
