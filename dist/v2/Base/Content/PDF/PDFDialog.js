"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.PDFDialog = void 0;
const pdfjsLib = __importStar(require("pdfjs-dist"));
const pdfjs_dist_1 = require("pdfjs-dist");
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
/**
 * PDFDialog — a modal PDF viewer (pdf.js): multi-page canvas render with a
 * sticky toolbar (zoom −/+, reset, fullscreen, download).
 *
 * `pdfjs-dist` is an optional peer dependency imported as a real ES module (so
 * it must be present at build). The worker URL is supplied by the caller (no
 * CDN). Not jsdom-testable → build/preview verified. Generalized from kavula's
 * PDFDialog (hardcoded worker path + German labels → options).
 */
class PDFDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * loaded document
     * @protected
     * @member {PDFDocumentProxy|null}
     */
    _pdfDocument = null;
    /**
     * active loading task (destroyed on reload)
     * @protected
     * @member {ReturnType<typeof pdfjsLib.getDocument>|null}
     */
    _loadingTask = null;
    /**
     * current url
     * @protected
     * @member {string}
     */
    _currentUrl = '';
    /**
     * current zoom scale
     * @protected
     * @member {number}
     */
    _scale;
    /**
     * default scale
     * @protected
     * @member {number}
     */
    _defaultScale;
    /**
     * minimum scale
     * @protected
     * @member {number}
     */
    _minScale;
    /**
     * maximum scale
     * @protected
     * @member {number}
     */
    _maxScale;
    /**
     * scale step
     * @protected
     * @member {number}
     */
    _scaleStep;
    /**
     * per-page caption builder
     * @protected
     * @member {PDFDialogPageLabelFn}
     */
    _pageLabel;
    /**
     * toolbar
     * @protected
     * @member {JQuery}
     */
    _toolbar;
    /**
     * pages container
     * @protected
     * @member {JQuery}
     */
    _pagesContainer;
    /**
     * zoom label
     * @protected
     * @member {JQuery}
     */
    _zoomLabel;
    /**
     * download link
     * @protected
     * @member {JQuery}
     */
    _downloadLink;
    /**
     * fullscreen icon
     * @protected
     * @member {JQuery}
     */
    _fullscreenBtnIcon;
    /**
     * saved inline style of .modal-content (for fullscreen restore)
     * @protected
     * @member {string}
     */
    _savedContentStyle = '';
    /**
     * Set the pdf.js worker URL globally (serve the worker yourself — no CDN).
     * @param {string} url
     */
    static setWorkerSrc(url) {
        pdfjs_dist_1.GlobalWorkerOptions.workerSrc = url;
    }
    /**
     * Constructor
     * @param {PDFDialogOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `pdfDialog${++PDFDialog._counter}`;
        super(options);
        if (options.workerSrc !== undefined) {
            pdfjs_dist_1.GlobalWorkerOptions.workerSrc = options.workerSrc;
        }
        this._defaultScale = options.defaultScale ?? 1.5;
        this._minScale = options.minScale ?? 0.25;
        this._maxScale = options.maxScale ?? 5.0;
        this._scaleStep = options.scaleStep ?? 0.25;
        this._scale = this._defaultScale;
        this._pageLabel = options.pageLabel ?? ((n) => `Page ${n}`);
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
    _buildToolbar(options) {
        const body = this.getBody().empty();
        this._toolbar = jQuery('<div class="pdfviewer-toolbar d-flex align-items-center bg-light border-bottom px-2 py-1" style="position: sticky; top: 0; z-index: 1020; gap: 4px;"/>');
        const btnOut = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.zoomOutTitle ?? 'Zoom out'}"><i class="fas fa-search-minus"></i></button>`).on('click', () => {
            void this._zoom(-this._scaleStep);
        });
        const btnIn = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.zoomInTitle ?? 'Zoom in'}"><i class="fas fa-search-plus"></i></button>`).on('click', () => {
            void this._zoom(+this._scaleStep);
        });
        const btnReset = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.resetTitle ?? 'Original size'}"><i class="fas fa-undo"></i></button>`).on('click', () => {
            void this._setScale(this._defaultScale);
        });
        this._fullscreenBtnIcon = jQuery('<i class="fas fa-expand"></i>');
        const btnFullscreen = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.fullscreenTitle ?? 'Fullscreen'}"/>`).append(this._fullscreenBtnIcon).on('click', () => this._toggleFullscreen());
        document.addEventListener('fullscreenchange', () => this._onFullscreenChange());
        this._zoomLabel = jQuery(`<span class="px-2 small text-muted" style="min-width: 56px; text-align: center;">${this._zoomPercent()}</span>`);
        this._downloadLink = jQuery(`<a class="btn btn-sm btn-outline-secondary ms-auto" title="${options.downloadTitle ?? 'Download PDF'}" download><i class="fas fa-download"></i></a>`);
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
    setMaxWidth(width) {
        this._innerElement.css('max-width', width);
    }
    /**
     * Lock the dialog height (applied to .modal-content).
     * @param {string} height
     */
    setHeight(height) {
        this._innerElement.find('.modal-content').css({
            'height': height,
            'max-height': height
        });
    }
    /**
     * Load + render a PDF from a URL; wires the download button to it.
     * @param {string} url
     */
    setPdf(url) {
        this._currentUrl = url;
        this._downloadLink.attr('href', url);
        this._scale = this._defaultScale;
        this._pagesContainer.empty();
        this._zoomLabel.text(this._zoomPercent());
        // Drop the previous loading task so worker memory doesn't accumulate
        // when several PDFs are opened in the same dialog instance.
        if (this._loadingTask) {
            this._loadingTask.destroy().catch(() => { });
            this._loadingTask = null;
            this._pdfDocument = null;
        }
        this._loadingTask = pdfjsLib.getDocument({ url: url });
        this._loadingTask.promise
            .then((pdf) => {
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
    _zoomPercent() {
        return `${Math.round(this._scale * 100)}%`;
    }
    /**
     * Zoom by a delta.
     * @param {number} delta
     * @protected
     */
    async _zoom(delta) {
        await this._setScale(this._scale + delta);
    }
    /**
     * Apply a clamped zoom scale and re-render.
     * @param {number} scale
     * @protected
     */
    async _setScale(scale) {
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
    _toggleFullscreen() {
        const content = this._innerElement.find('.modal-content').get(0);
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
    _onFullscreenChange() {
        const content = this._innerElement.find('.modal-content').get(0);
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
    async _renderPages() {
        this._zoomLabel.text(this._zoomPercent());
        this._pagesContainer.empty();
        if (!this._pdfDocument) {
            return;
        }
        const pdf = this._pdfDocument;
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            // eslint-disable-next-line no-await-in-loop
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale: this._scale });
            const canvas = document.createElement('canvas');
            canvas.style.border = '1px solid #ddd';
            canvas.style.display = 'block';
            canvas.style.margin = '0 auto';
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const ctx = canvas.getContext('2d');
            page.render({
                canvasContext: ctx,
                viewport: viewport,
                canvas: canvas
            }).promise.then();
            const pageLabel = jQuery('<div>')
                .text(this._pageLabel(pageNum))
                .css({ margin: '10px 0 5px', 'font-weight': 'bold', 'text-align': 'center' });
            this._pagesContainer.append(pageLabel).append(canvas);
        }
    }
}
exports.PDFDialog = PDFDialog;
