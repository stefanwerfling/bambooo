import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';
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
    content?: ComponentContent|ComponentContent[];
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
export class NavTab extends Widget {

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
    protected _tabIds: string[] = [];

    /**
     * Constructor
     * @param {NavTabOptions} opt
     */
    public constructor(opt?: NavTabOptions) {
        let options: NavTabOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        const aId = options.navId ?? this._uniqId();

        this._nav = jQuery<HTMLUListElement>(`<ul class="nav nav-tabs" id="${aId}" role="tablist" />`).appendTo(this._element);
        this._body = jQuery<HTMLDivElement>(`<div class="tab-content" id="${aId}-tabContent" />`).appendTo(this._element);

        if (options.tabs) {
            for (const def of options.tabs) {
                const tab = this.addTab(def.title, def.id);

                if (def.content !== undefined) {
                    Component.appendContentTo(tab.body, def.content);
                }
            }
        }

        if (options.onLoad !== undefined) {
            this.setOnLoad(options.onLoad);
        }

        if (options.selectedTab !== undefined) {
            this.setTabSelect(options.selectedTab);
        }
    }

    /**
     * addTab
     * @param {string|JQuery} title
     * @param {string} id
     * @returns {NavTabElements}
     */
    public addTab(title: ComponentContent, id?: string): NavTabElements {
        let activ = '';
        let show = '';

        if (this._tabIds.length === 0) {
            activ = 'active';
            show = 'show';
        }

        const aId = id ?? this._uniqId();

        this._tabIds.push(aId);

        const li = jQuery<HTMLLIElement>('<li class="nav-item" />').appendTo(this._nav);
        // Bootstrap 5 (AdminLTE 4) uses the `data-bs-*` attribute namespace.
        const etitle = jQuery<HTMLAnchorElement>(`<a class="nav-link ${activ}" id="${aId}-tab" data-bs-toggle="pill" data-bs-target="#${aId}-content" href="#${aId}-content" role="tab" aria-controls="${aId}-content" aria-selected="true"></a>`).appendTo(li);

        Component.appendContentTo(etitle, title);

        const body = jQuery<HTMLDivElement>(`<div class="tab-pane fade ${activ} ${show}" id="${aId}-content" role="tabpanel" aria-labelledby="${aId}-tab"/>`).appendTo(this._body);

        return {
            id: aId,
            tab: li,
            title: etitle,
            body: body
        };
    }

    /**
     * setTabSelect
     * @param {number} index
     */
    public setTabSelect(index: number): void {
        this._nav.find('a').each((tindex: number, telement: HTMLAnchorElement): void => {
            if (index === tindex) {
                const tabElement = jQuery<HTMLElement>(telement) as unknown as {tab?: (action: string) => void};

                if (typeof tabElement.tab === 'function') {
                    tabElement.tab('show');
                }
            }
        });
    }

    /**
     * Set on load
     * @param {NavTabOnLoad} onload
     */
    public setOnLoad(onload: NavTabOnLoad): void {
        this._nav.on('tabsload', (event: Event, ui: unknown): void => {
            onload(event, ui as {tab: JQuery; panel: JQuery});
        });
    }

    /**
     * hide
     */
    public override hide(): void {
        this._nav.hide();
        this._body.hide();
    }

    /**
     * show
     */
    public override show(): void {
        this._body.show();
        this._nav.show();
    }

}
