import {Lang} from '../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Close callback of a SidePanel; return false to keep it open (e.g. unsaved changes)
 */
export type SidePanelCloseFn = () => boolean|Promise<boolean>;

/**
 * SidePanel options
 */
export type SidePanelOptions = WidgetOptions & {
    title?: string|JQuery;
};

/**
 * SidePanel - a card next to the main content (inspector, details): header with title and close button, scrolling
 * body, footer for buttons. The panel fills the height of its column; hidden until `open()`.
 */
export class SidePanel extends Widget {

    /**
     * title element
     * @protected
     * @member {JQuery}
     */
    protected _title: JQuery;

    /**
     * body
     * @protected
     * @member {JQuery}
     */
    protected _body: JQuery;

    /**
     * footer
     * @protected
     * @member {JQuery}
     */
    protected _footer: JQuery;

    /**
     * close callback
     * @protected
     * @member {SidePanelCloseFn|null}
     */
    protected _onClose: SidePanelCloseFn|null = null;

    /**
     * Constructor
     * @param {SidePanelOptions} opt
     */
    public constructor(opt?: SidePanelOptions) {
        const options: SidePanelOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div class="card d-none"/>');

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
        .attr('aria-label', Lang.t('Close'))
        .attr('title', Lang.t('Close'))
        .on('click', (): void => {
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
    public static installStyle(): void {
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
    public setTitle(title: string|JQuery): void {
        this._title.empty();

        if (typeof title === 'string') {
            this._title.text(title);
        } else {
            this._title.append(title);
        }
    }

    /**
     * Body
     * @returns {JQuery}
     */
    public getBody(): JQuery {
        return this._body;
    }

    /**
     * Footer
     * @returns {JQuery}
     */
    public getFooter(): JQuery {
        return this._footer;
    }

    /**
     * Callback before closing by the close button
     * @param {SidePanelCloseFn|null} fn
     */
    public setOnClose(fn: SidePanelCloseFn|null): void {
        this._onClose = fn;
    }

    /**
     * Show
     */
    public open(): void {
        this._element.removeClass('d-none');
    }

    /**
     * Hide (without asking)
     */
    public close(): void {
        this._element.addClass('d-none');
    }

    /**
     * Close after asking the close callback
     * @returns {Promise<boolean>} closed
     */
    public async requestClose(): Promise<boolean> {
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
    public isOpen(): boolean {
        return !this._element.hasClass('d-none');
    }

}
