import * as pdfjsLib from 'pdfjs-dist';
import {GlobalWorkerOptions, PDFDocumentProxy} from 'pdfjs-dist';
import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog.js';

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
export class PDFDialog extends ModalDialog {

    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

    /**
     * loaded document
     * @protected
     * @member {PDFDocumentProxy|null}
     */
    protected _pdfDocument: PDFDocumentProxy|null = null;

    /**
     * active loading task (destroyed on reload)
     * @protected
     * @member {ReturnType<typeof pdfjsLib.getDocument>|null}
     */
    protected _loadingTask: ReturnType<typeof pdfjsLib.getDocument>|null = null;

    /**
     * current url
     * @protected
     * @member {string}
     */
    protected _currentUrl: string = '';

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
    protected _toolbar!: JQuery;

    /**
     * pages container
     * @protected
     * @member {JQuery}
     */
    protected _pagesContainer!: JQuery;

    /**
     * zoom label
     * @protected
     * @member {JQuery}
     */
    protected _zoomLabel!: JQuery;

    /**
     * download link
     * @protected
     * @member {JQuery}
     */
    protected _downloadLink!: JQuery;

    /**
     * fullscreen icon
     * @protected
     * @member {JQuery}
     */
    protected _fullscreenBtnIcon!: JQuery;

    /**
     * saved inline style of .modal-content (for fullscreen restore)
     * @protected
     * @member {string}
     */
    protected _savedContentStyle: string = '';

    /**
     * Set the pdf.js worker URL globally (serve the worker yourself — no CDN).
     * @param {string} url
     */
    public static setWorkerSrc(url: string): void {
        GlobalWorkerOptions.workerSrc = url;
    }

    /**
     * Constructor
     * @param {PDFDialogOptions} opt
     */
    public constructor(opt?: PDFDialogOptions) {
        let options: PDFDialogOptions = {};

        if (opt) {
            options = opt;
        }

        options.modalType = options.modalType ?? ModalDialogType.large;
        options.id = options.id ?? `pdfDialog${++PDFDialog._counter}`;

        super(options);

        if (options.workerSrc !== undefined) {
            GlobalWorkerOptions.workerSrc = options.workerSrc;
        }

        this._defaultScale = options.defaultScale ?? 1.5;
        this._minScale = options.minScale ?? 0.25;
        this._maxScale = options.maxScale ?? 5.0;
        this._scaleStep = options.scaleStep ?? 0.25;
        this._scale = this._defaultScale;
        this._pageLabel = options.pageLabel ?? ((n): string => `Page ${n}`);

        this.setTitle(options.title ?? 'PDF Viewer');

        this._innerElement
            .addClass('modal-dialog-centered modal-dialog-scrollable')
            .css('max-width', options.maxWidth ?? '100%');

        this._buildToolbar(options);

        if (options.height !== undefined) {
            this.setHeight(options.height);
        }

        if (options.url !== undefined) {
            this.setPdf(options.url);
        }
    }

    /**
     * Build the sticky toolbar.
     * @param {PDFDialogOptions} options
     * @protected
     */
    protected _buildToolbar(options: PDFDialogOptions): void {
        const body = this.getBody().empty();

        this._toolbar = jQuery(
            '<div class="pdfviewer-toolbar d-flex align-items-center bg-light border-bottom px-2 py-1" style="position: sticky; top: 0; z-index: 1020; gap: 4px;"/>'
        );

        const btnOut = jQuery(
            `<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.zoomOutTitle ?? 'Zoom out'}"><i class="fas fa-search-minus"></i></button>`
        ).on('click', (): void => {
            void this._zoom(-this._scaleStep);
        });

        const btnIn = jQuery(
            `<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.zoomInTitle ?? 'Zoom in'}"><i class="fas fa-search-plus"></i></button>`
        ).on('click', (): void => {
            void this._zoom(+this._scaleStep);
        });

        const btnReset = jQuery(
            `<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.resetTitle ?? 'Original size'}"><i class="fas fa-undo"></i></button>`
        ).on('click', (): void => {
            void this._setScale(this._defaultScale);
        });

        this._fullscreenBtnIcon = jQuery('<i class="fas fa-expand"></i>');
        const btnFullscreen = jQuery(
            `<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.fullscreenTitle ?? 'Fullscreen'}"/>`
        ).append(this._fullscreenBtnIcon).on('click', (): void => this._toggleFullscreen());

        document.addEventListener('fullscreenchange', (): void => this._onFullscreenChange());

        this._zoomLabel = jQuery(
            `<span class="px-2 small text-muted" style="min-width: 56px; text-align: center;">${this._zoomPercent()}</span>`
        );

        this._downloadLink = jQuery(
            `<a class="btn btn-sm btn-outline-secondary ms-auto" title="${options.downloadTitle ?? 'Download PDF'}" download><i class="fas fa-download"></i></a>`
        );

        this._toolbar
            .append(btnOut)
            .append(this._zoomLabel)
            .append(btnIn)
            .append(btnReset)
            .append(btnFullscreen)
            .append(this._downloadLink);

        this._pagesContainer = jQuery('<div class="pdfviewer-pages p-2"/>');

        body.append(this._toolbar).append(this._pagesContainer);
    }

    /**
     * Constrain the dialog width.
     * @param {string} width
     */
    public setMaxWidth(width: string): void {
        this._innerElement.css('max-width', width);
    }

    /**
     * Lock the dialog height (applied to .modal-content).
     * @param {string} height
     */
    public setHeight(height: string): void {
        this._innerElement.find('.modal-content').css({
            'height': height,
            'max-height': height
        });
    }

    /**
     * Load + render a PDF from a URL; wires the download button to it.
     * @param {string} url
     */
    public setPdf(url: string): void {
        this._currentUrl = url;
        this._downloadLink.attr('href', url);
        this._scale = this._defaultScale;
        this._pagesContainer.empty();
        this._zoomLabel.text(this._zoomPercent());

        // Drop the previous loading task so worker memory doesn't accumulate
        // when several PDFs are opened in the same dialog instance.
        if (this._loadingTask) {
            this._loadingTask.destroy().catch((): void => {});
            this._loadingTask = null;
            this._pdfDocument = null;
        }

        this._loadingTask = pdfjsLib.getDocument({url: url});
        this._loadingTask.promise
            .then((pdf): Promise<void> => {
                this._pdfDocument = pdf;
                return this._renderPages();
            })
            .catch(console.error);
    }

    /**
     * Current zoom as a percent string.
     * @protected
     * @returns {string}
     */
    protected _zoomPercent(): string {
        return `${Math.round(this._scale * 100)}%`;
    }

    /**
     * Zoom by a delta.
     * @param {number} delta
     * @protected
     */
    protected async _zoom(delta: number): Promise<void> {
        await this._setScale(this._scale + delta);
    }

    /**
     * Apply a clamped zoom scale and re-render.
     * @param {number} scale
     * @protected
     */
    protected async _setScale(scale: number): Promise<void> {
        const clamped = Math.max(this._minScale, Math.min(this._maxScale, scale));

        if (Math.abs(clamped - this._scale) < 0.001) {
            return;
        }

        this._scale = clamped;
        await this._renderPages();
    }

    /**
     * Toggle native fullscreen on .modal-content.
     * @protected
     */
    protected _toggleFullscreen(): void {
        const content = this._innerElement.find('.modal-content').get(0) as HTMLElement|undefined;

        if (!content) {
            return;
        }

        if (document.fullscreenElement === content) {
            document.exitFullscreen().catch(console.error);
            return;
        }

        this._savedContentStyle = content.style.cssText;
        content.style.cssText += ';width:100vw;max-width:100vw;height:100vh;max-height:100vh;background:#fff;';

        content.requestFullscreen().catch(console.error);
    }

    /**
     * Sync the fullscreen icon + restore style on exit.
     * @protected
     */
    protected _onFullscreenChange(): void {
        const content = this._innerElement.find('.modal-content').get(0) as HTMLElement|undefined;

        if (!content) {
            return;
        }

        const isFs = document.fullscreenElement === content;

        this._fullscreenBtnIcon
            .removeClass('fa-expand fa-compress')
            .addClass(isFs ? 'fa-compress' : 'fa-expand');

        if (!isFs) {
            content.style.cssText = this._savedContentStyle;
        }
    }

    /**
     * Render every page at the current scale.
     * @protected
     */
    protected async _renderPages(): Promise<void> {
        this._zoomLabel.text(this._zoomPercent());
        this._pagesContainer.empty();

        if (!this._pdfDocument) {
            return;
        }

        const pdf = this._pdfDocument;

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            // eslint-disable-next-line no-await-in-loop
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({scale: this._scale});

            const canvas = document.createElement('canvas');
            canvas.style.border = '1px solid #ddd';
            canvas.style.display = 'block';
            canvas.style.margin = '0 auto';
            canvas.width = viewport.width;
            canvas.height = viewport.height;

            const ctx = canvas.getContext('2d')!;
            page.render({
                canvasContext: ctx,
                viewport: viewport,
                canvas: canvas
            }).promise.then();

            const pageLabel = jQuery('<div>')
                .text(this._pageLabel(pageNum))
                .css({margin: '10px 0 5px', 'font-weight': 'bold', 'text-align': 'center'});

            this._pagesContainer.append(pageLabel).append(canvas);
        }
    }

}
