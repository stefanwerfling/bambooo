"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavTab = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * NavTab object
 */
class NavTab extends Widget_1.Widget {
    /**
     * nav
     * @protected
     * @member {JQuery<HTMLUListElement>}
     */
    _nav;
    /**
     * body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _body;
    /**
     * tab ids
     * @protected
     * @member {string[]}
     */
    _tabIds = [];
    /**
     * The created tab elements, kept so tab switching can operate on the
     * stored jQuery references instead of resolving global `#id` selectors.
     * The latter breaks when two NavTab instances live in the DOM at once
     * with colliding ids (e.g. a modal re-created on every open) — Bootstrap
     * would then toggle the first (often hidden) match.
     * @protected
     * @member {NavTabElements[]}
     */
    _elements = [];
    /**
     * Constructor
     * @param {NavTabOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        super(options);
        const aId = options.navId ?? this._uniqId();
        this._nav = jQuery(`<ul class="nav nav-tabs" id="${aId}" role="tablist" />`).appendTo(this._element);
        // `pt-3` keeps the panel content from colliding with the tab bar
        // (tab panels otherwise have no padding, so the first heading hugs
        // the tabs).
        this._body = jQuery(`<div class="tab-content pt-3" id="${aId}-tabContent" />`).appendTo(this._element);
        if (options.tabs) {
            for (const def of options.tabs) {
                const tab = this.addTab(def.title, def.id);
                if (def.content !== undefined) {
                    Component_1.Component.appendContentTo(tab.body, def.content);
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
    addTab(title, id) {
        let activ = '';
        let show = '';
        if (this._tabIds.length === 0) {
            activ = 'active';
            show = 'show';
        }
        const aId = id ?? this._uniqId();
        this._tabIds.push(aId);
        const li = jQuery('<li class="nav-item" />').appendTo(this._nav);
        // Switching is handled by an instance-scoped click handler (see below)
        // rather than the Bootstrap `data-bs-toggle` data-api, whose global
        // `#id` target resolution misbehaves when ids collide across NavTab
        // instances. `href` is kept for semantics; the handler prevents default.
        const etitle = jQuery(`<a class="nav-link ${activ}" id="${aId}-tab" href="#${aId}-content" role="tab" aria-controls="${aId}-content" aria-selected="${activ ? 'true' : 'false'}"></a>`).appendTo(li);
        Component_1.Component.appendContentTo(etitle, title);
        const body = jQuery(`<div class="tab-pane fade ${activ} ${show}" id="${aId}-content" role="tabpanel" aria-labelledby="${aId}-tab"/>`).appendTo(this._body);
        const element = {
            id: aId,
            tab: li,
            title: etitle,
            body: body
        };
        this._elements.push(element);
        etitle.on('click', (event) => {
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
    _activate(element) {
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
    setTabSelect(index) {
        const element = this._elements[index];
        if (element) {
            this._activate(element);
        }
    }
    /**
     * Set on load
     * @param {NavTabOnLoad} onload
     */
    setOnLoad(onload) {
        this._nav.on('tabsload', (event, ui) => {
            onload(event, ui);
        });
    }
    /**
     * hide
     */
    hide() {
        this._nav.hide();
        this._body.hide();
    }
    /**
     * show
     */
    show() {
        this._body.show();
        this._nav.show();
    }
}
exports.NavTab = NavTab;
