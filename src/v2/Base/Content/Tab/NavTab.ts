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
     * The created tab elements, kept so tab switching can operate on the
     * stored jQuery references instead of resolving global `#id` selectors.
     * The latter breaks when two NavTab instances live in the DOM at once
     * with colliding ids (e.g. a modal re-created on every open) — Bootstrap
     * would then toggle the first (often hidden) match.
     * @protected
     * @member {NavTabElements[]}
     */
    protected _elements: NavTabElements[] = [];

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
        // `pt-3` keeps the panel content from colliding with the tab bar
        // (tab panels otherwise have no padding, so the first heading hugs
        // the tabs).
        this._body = jQuery<HTMLDivElement>(`<div class="tab-content pt-3" id="${aId}-tabContent" />`).appendTo(this._element);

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
        // Switching is handled by an instance-scoped click handler (see below)
        // rather than the Bootstrap `data-bs-toggle` data-api, whose global
        // `#id` target resolution misbehaves when ids collide across NavTab
        // instances. `href` is kept for semantics; the handler prevents default.
        const etitle = jQuery<HTMLAnchorElement>(`<a class="nav-link ${activ}" id="${aId}-tab" href="#${aId}-content" role="tab" aria-controls="${aId}-content" aria-selected="${activ ? 'true' : 'false'}"></a>`).appendTo(li);

        Component.appendContentTo(etitle, title);

        const body = jQuery<HTMLDivElement>(`<div class="tab-pane fade ${activ} ${show}" id="${aId}-content" role="tabpanel" aria-labelledby="${aId}-tab"/>`).appendTo(this._body);

        const element: NavTabElements = {
            id: aId,
            tab: li,
            title: etitle,
            body: body
        };

        this._elements.push(element);

        etitle.on('click', (event: Event): void => {
            event.preventDefault();
            this._activate(element);
        });

        return element;
    }

    /**
     * Activate a tab (and its panel) using the stored element references, so
     * the switch is scoped to this NavTab instance and immune to colliding
     * `#id`s elsewhere in the document.
     * @param {NavTabElements} element
     * @protected
     */
    protected _activate(element: NavTabElements): void {
        for (const el of this._elements) {
            const isTarget = el === element;

            el.title.toggleClass('active', isTarget);
            el.title.attr('aria-selected', isTarget ? 'true' : 'false');
            el.body.toggleClass('active', isTarget);
            el.body.toggleClass('show', isTarget);
        }
    }

    /**
     * setTabSelect
     * @param {number} index
     */
    public setTabSelect(index: number): void {
        const element = this._elements[index];

        if (element) {
            this._activate(element);
        }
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
