"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidePanel = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Widget_1 = require("../../Widget");
/**
 * SidePanel - a card next to the main content (inspector, details): header with title and close button, scrolling
 * body, footer for buttons. The panel fills the height of its column; hidden until `open()`.
 */
class SidePanel extends Widget_1.Widget {
    /**
     * title element
     * @protected
     * @member {JQuery}
     */
    _title;
    /**
     * body
     * @protected
     * @member {JQuery}
     */
    _body;
    /**
     * footer
     * @protected
     * @member {JQuery}
     */
    _footer;
    /**
     * close callback
     * @protected
     * @member {SidePanelCloseFn|null}
     */
    _onClose = null;
    /**
     * Constructor
     * @param {SidePanelOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div class="card d-none"/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-side-panel'].concat(options.class);
        super(options);
        SidePanel.installStyle();
        const header = jQuery('<div class="card-header d-flex align-items-center gap-2"/>').appendTo(this._element);
        this._title = jQuery('<div class="flex-grow-1 text-truncate fw-semibold"/>').appendTo(header);
        jQuery('<button type="button" class="btn-close"/>')
            .attr('aria-label', Lang_1.Lang.t('Close'))
            .attr('title', Lang_1.Lang.t('Close'))
            .on('click', () => {
            this.requestClose().then();
        })
            .appendTo(header);
        this._body = jQuery('<div class="card-body bambooo-side-panel-body"/>').appendTo(this._element);
        this._footer = jQuery('<div class="card-footer d-flex gap-2 justify-content-end"/>').appendTo(this._element);
        if (options.title !== undefined) {
            this.setTitle(options.title);
        }
    }
    /**
     * CSS of the panel (once per page)
     */
    static installStyle() {
        if (document.getElementById('bambooo-side-panel-style') !== null) {
            return;
        }
        jQuery('<style id="bambooo-side-panel-style"/>').text([
            '.bambooo-side-panel{display:flex;flex-direction:column;height:100%;min-height:0;}',
            '.bambooo-side-panel.d-none{display:none!important;}',
            '.bambooo-side-panel-body{overflow-y:auto;flex:1 1 auto;min-height:0;}'
        ].join('')).appendTo('head');
    }
    /**
     * Set the title
     * @param {string|JQuery} title
     */
    setTitle(title) {
        this._title.empty();
        if (typeof title === 'string') {
            this._title.text(title);
        }
        else {
            this._title.append(title);
        }
    }
    /**
     * Body
     * @returns {JQuery}
     */
    getBody() {
        return this._body;
    }
    /**
     * Footer
     * @returns {JQuery}
     */
    getFooter() {
        return this._footer;
    }
    /**
     * Callback before closing by the close button
     * @param {SidePanelCloseFn|null} fn
     */
    setOnClose(fn) {
        this._onClose = fn;
    }
    /**
     * Show
     */
    open() {
        this._element.removeClass('d-none');
    }
    /**
     * Hide (without asking)
     */
    close() {
        this._element.addClass('d-none');
    }
    /**
     * Close after asking the close callback
     * @returns {Promise<boolean>} closed
     */
    async requestClose() {
        if (this._onClose !== null && !await this._onClose()) {
            return false;
        }
        this.close();
        return true;
    }
    /**
     * Shown
     * @returns {boolean}
     */
    isOpen() {
        return !this._element.hasClass('d-none');
    }
}
exports.SidePanel = SidePanel;
