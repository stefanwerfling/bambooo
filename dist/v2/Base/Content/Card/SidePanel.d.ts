import { Widget, WidgetOptions } from '../../Widget';
/**
 * Close callback of a SidePanel; return false to keep it open (e.g. unsaved changes)
 */
export type SidePanelCloseFn = () => boolean | Promise<boolean>;
/**
 * SidePanel options
 */
export type SidePanelOptions = WidgetOptions & {
    title?: string | JQuery;
};
/**
 * SidePanel - a card next to the main content (inspector, details): header with title and close button, scrolling
 * body, footer for buttons. The panel fills the height of its column; hidden until `open()`.
 */
export declare class SidePanel extends Widget {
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
    protected _onClose: SidePanelCloseFn | null;
    /**
     * Constructor
     * @param {SidePanelOptions} opt
     */
    constructor(opt?: SidePanelOptions);
    /**
     * CSS of the panel (once per page)
     */
    static installStyle(): void;
    /**
     * Set the title
     * @param {string|JQuery} title
     */
    setTitle(title: string | JQuery): void;
    /**
     * Body
     * @returns {JQuery}
     */
    getBody(): JQuery;
    /**
     * Footer
     * @returns {JQuery}
     */
    getFooter(): JQuery;
    /**
     * Callback before closing by the close button
     * @param {SidePanelCloseFn|null} fn
     */
    setOnClose(fn: SidePanelCloseFn | null): void;
    /**
     * Show
     */
    open(): void;
    /**
     * Hide (without asking)
     */
    close(): void;
    /**
     * Close after asking the close callback
     * @returns {Promise<boolean>} closed
     */
    requestClose(): Promise<boolean>;
    /**
     * Shown
     * @returns {boolean}
     */
    isOpen(): boolean;
}
