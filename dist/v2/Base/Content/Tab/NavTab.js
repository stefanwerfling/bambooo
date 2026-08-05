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
        this._body = jQuery(`<div class="tab-content" id="${aId}-tabContent" />`).appendTo(this._element);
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
        // Bootstrap 5 (AdminLTE 4) uses the `data-bs-*` attribute namespace.
        const etitle = jQuery(`<a class="nav-link ${activ}" id="${aId}-tab" data-bs-toggle="pill" data-bs-target="#${aId}-content" href="#${aId}-content" role="tab" aria-controls="${aId}-content" aria-selected="true"></a>`).appendTo(li);
        Component_1.Component.appendContentTo(etitle, title);
        const body = jQuery(`<div class="tab-pane fade ${activ} ${show}" id="${aId}-content" role="tabpanel" aria-labelledby="${aId}-tab"/>`).appendTo(this._body);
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
    setTabSelect(index) {
        this._nav.find('a').each((tindex, telement) => {
            if (index === tindex) {
                const tabElement = jQuery(telement);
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
