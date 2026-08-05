import * as pdfjsLib from 'pdfjs-dist';
import { PDFDocumentProxy } from 'pdfjs-dist';
import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog.js';
/**
 * Builds a per-page caption. Default: `Page {n}`.
 */
export type PDFDialogPageLabelFn = (pageNumber: number) => string;
/**
 * PDFDialog options
 */
export type PDFDialogOptions = ModalDialogOptions & {
    /**
     * PDF URL to load immediately.
     * @member {string}
     */
    url?: string;
    /**
     * pdf.js worker URL. Sets `GlobalWorkerOptions.workerSrc` (serve the worker
     * yourself — no CDN). Can also be set once globally via
     * {@link PDFDialog.setWorkerSrc}.
     * @member {string}
     */
    workerSrc?: string;
    /**
     * Initial zoom scale. Default: 1.5.
     * @member {number}
     */
    defaultScale?: number;
    /**
     * Minimum zoom. Default: 0.25.
     * @member {number}
     */
    minScale?: number;
    /**
     * Maximum zoom. Default: 5.0.
     * @member {number}
     */
    maxScale?: number;
    /**
     * Zoom step. Default: 0.25.
     * @member {number}
     */
    scaleStep?: number;
    /**
     * Constrain the dialog width (any CSS length).
     * @member {string}
     */
    maxWidth?: string;
    /**
     * Lock the dialog height (any CSS length).
     * @member {string}
     */
    height?: string;
    /**
     * Zoom-out button title. Default: 'Zoom out'.
     * @member {string}
     */
    zoomOutTitle?: string;
    /**
     * Zoom-in button title. Default: 'Zoom in'.
     * @member {string}
     */
    zoomInTitle?: string;
    /**
     * Reset button title. Default: 'Original size'.
     * @member {string}
     */
    resetTitle?: string;
    /**
     * Fullscreen button title. Default: 'Fullscreen'.
     * @member {string}
     */
    fullscreenTitle?: string;
    /**
     * Download button title. Default: 'Download PDF'.
     * @member {string}
     */
    downloadTitle?: string;
    /**
     * Per-page caption builder. Default: `Page {n}`.
     * @member {PDFDialogPageLabelFn}
     */
    pageLabel?: PDFDialogPageLabelFn;
};
/**
 * PDFDialog — a modal PDF viewer (pdf.js): multi-page canvas render with a
 * sticky toolbar (zoom −/+, reset, fullscreen, download).
 *
 * `pdfjs-dist` is an optional peer dependency imported as a real ES module (so
 * it must be present at build). The worker URL is supplied by the caller (no
 * CDN). Not jsdom-testable → build/preview verified. Generalized from kavula's
 * PDFDialog (hardcoded worker path + German labels → options).
 */
export declare class PDFDialog extends ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
    /**
     * loaded document
     * @protected
     * @member {PDFDocumentProxy|null}
     */
    protected _pdfDocument: PDFDocumentProxy | null;
    /**
     * active loading task (destroyed on reload)
     * @protected
     * @member {ReturnType<typeof pdfjsLib.getDocument>|null}
     */
    protected _loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null;
    /**
     * current url
     * @protected
     * @member {string}
     */
    protected _currentUrl: string;
    /**
     * current zoom scale
     * @protected
     * @member {number}
     */
    protected _scale: number;
    /**
     * default scale
     * @protected
     * @member {number}
     */
    protected _defaultScale: number;
    /**
     * minimum scale
     * @protected
     * @member {number}
     */
    protected _minScale: number;
    /**
     * maximum scale
     * @protected
     * @member {number}
     */
    protected _maxScale: number;
    /**
     * scale step
     * @protected
     * @member {number}
     */
    protected _scaleStep: number;
    /**
     * per-page caption builder
     * @protected
     * @member {PDFDialogPageLabelFn}
     */
    protected _pageLabel: PDFDialogPageLabelFn;
    /**
     * toolbar
     * @protected
     * @member {JQuery}
     */
    protected _toolbar: JQuery;
    /**
     * pages container
     * @protected
     * @member {JQuery}
     */
    protected _pagesContainer: JQuery;
    /**
     * zoom label
     * @protected
     * @member {JQuery}
     */
    protected _zoomLabel: JQuery;
    /**
     * download link
     * @protected
     * @member {JQuery}
     */
    protected _downloadLink: JQuery;
    /**
     * fullscreen icon
     * @protected
     * @member {JQuery}
     */
    protected _fullscreenBtnIcon: JQuery;
    /**
     * saved inline style of .modal-content (for fullscreen restore)
     * @protected
     * @member {string}
     */
    protected _savedContentStyle: string;
    /**
     * Set the pdf.js worker URL globally (serve the worker yourself — no CDN).
     * @param {string} url
     */
    static setWorkerSrc(url: string): void;
    /**
     * Constructor
     * @param {PDFDialogOptions} opt
     */
    constructor(opt?: PDFDialogOptions);
    /**
     * Build the sticky toolbar.
     * @param {PDFDialogOptions} options
     * @protected
     */
    protected _buildToolbar(options: PDFDialogOptions): void;
    /**
     * Constrain the dialog width.
     * @param {string} width
     */
    setMaxWidth(width: string): void;
    /**
     * Lock the dialog height (applied to .modal-content).
     * @param {string} height
     */
    setHeight(height: string): void;
    /**
     * Load + render a PDF from a URL; wires the download button to it.
     * @param {string} url
     */
    setPdf(url: string): void;
    /**
     * Current zoom as a percent string.
     * @protected
     * @returns {string}
     */
    protected _zoomPercent(): string;
    /**
     * Zoom by a delta.
     * @param {number} delta
     * @protected
     */
    protected _zoom(delta: number): Promise<void>;
    /**
     * Apply a clamped zoom scale and re-render.
     * @param {number} scale
     * @protected
     */
    protected _setScale(scale: number): Promise<void>;
    /**
     * Toggle native fullscreen on .modal-content.
     * @protected
     */
    protected _toggleFullscreen(): void;
    /**
     * Sync the fullscreen icon + restore style on exit.
     * @protected
     */
    protected _onFullscreenChange(): void;
    /**
     * Render every page at the current scale.
     * @protected
     */
    protected _renderPages(): Promise<void>;
}
