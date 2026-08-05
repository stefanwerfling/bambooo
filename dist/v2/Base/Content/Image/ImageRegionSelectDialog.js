"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageRegionSelectDialog = void 0;
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ButtonDefault_js_1 = require("../Button/ButtonDefault.js");
/**
 * ImageRegionSelectDialog — a modal that shows an image and lets the user mark a
 * crop region (plus rotate it) before confirming.
 *
 * The image is drawn into a `<canvas>` so arbitrary rotations (quick 90° steps +
 * a ±15° fine slider) can be applied client-side without coordinate drift: the
 * canvas is sized to the rotated frame's bounding box and the region is
 * normalized against canvas pixels. Pointer Events drive the selection so mouse,
 * touch and pen behave identically — the rectangle can be drawn from scratch,
 * moved, or resized by its four corner handles. Domain-free (generalized from
 * kavula's OcrRegionSelectDialog): the image source and all labels are options.
 */
class ImageRegionSelectDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * Minimum selection size as a fraction of the displayed canvas.
     */
    static MIN_FRAC = 0.05;
    /**
     * Size of the corner resize handles in CSS pixels.
     */
    static HANDLE_SIZE = 22;
    /**
     * Max edge length of the display canvas in CSS pixels.
     */
    static DISPLAY_MAX_EDGE = 1600;
    /**
     * Range of the fine rotation slider in degrees (centered around 0).
     */
    static FINE_RANGE_DEG = 15;
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * off-screen source image
     * @protected
     * @member {HTMLImageElement}
     */
    _sourceImg;
    /**
     * stage containing the canvas + overlays
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _stage;
    /**
     * canvas showing the rotated image
     * @protected
     * @member {JQuery<HTMLCanvasElement>}
     */
    _canvas;
    /**
     * the four darken-outside mask rectangles (top/right/bottom/left)
     * @protected
     * @member {[JQuery, JQuery, JQuery, JQuery]}
     */
    _mask;
    /**
     * selection rectangle outline
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _rectEl;
    /**
     * corner handle elements
     * @protected
     * @member {{tl: JQuery; tr: JQuery; bl: JQuery; br: JQuery}}
     */
    _handles;
    /**
     * hint text below the stage
     * @protected
     * @member {JQuery}
     */
    _hint;
    /**
     * current selection rectangle in CSS pixels
     * @protected
     * @member {RectPx}
     */
    _rect = { x: 0, y: 0, w: 0, h: 0 };
    /**
     * current drag mode
     * @protected
     * @member {DragMode}
     */
    _drag = { kind: 'none' };
    /**
     * active drag pointer id
     * @protected
     * @member {number|null}
     */
    _activePointerId = null;
    /**
     * confirm handler
     * @protected
     * @member {ImageRegionConfirmFn|null}
     */
    _onConfirm = null;
    /**
     * base rotation (multiple of 90) in [0, 360)
     * @protected
     * @member {number}
     */
    _baseRotation = 0;
    /**
     * fine rotation in degrees (±FINE_RANGE_DEG)
     * @protected
     * @member {number}
     */
    _fineRotation = 0;
    /**
     * live effective-angle readout
     * @protected
     * @member {JQuery}
     */
    _angleLabel;
    /**
     * fine rotation slider
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _fineSlider;
    /**
     * Constructor
     * @param {ImageRegionSelectDialogOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `imageRegionSelect${++ImageRegionSelectDialog._counter}`;
        super(options);
        this.setTitle(options.title ?? 'Select image region');
        this._header_title.prepend(jQuery('<i class="fas fa-crop-alt me-2"/>'));
        const body = jQuery('<div class="card-body"/>').appendTo(this._body);
        // ----- Rotation toolbar ----------------------------------------
        const toolbar = jQuery('<div class="d-flex flex-wrap align-items-center justify-content-center mb-2" style="gap: 8px;"/>').appendTo(body);
        const btnRotLeft = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.rotateLeftTitle ?? 'Rotate left 90°'}"><i class="fas fa-undo me-1"/>90°</button>`).appendTo(toolbar);
        btnRotLeft.on('click', () => {
            this._setBaseRotation(this._baseRotation - 90);
        });
        const btnRotRight = jQuery(`<button type="button" class="btn btn-sm btn-outline-secondary" title="${options.rotateRightTitle ?? 'Rotate right 90°'}"><i class="fas fa-redo me-1"/>90°</button>`).appendTo(toolbar);
        btnRotRight.on('click', () => {
            this._setBaseRotation(this._baseRotation + 90);
        });
        const sliderWrap = jQuery('<div class="d-flex align-items-center" style="gap: 6px;"/>').appendTo(toolbar);
        jQuery(`<small class="text-muted">${options.fineLabel ?? 'Fine'}</small>`).appendTo(sliderWrap);
        this._fineSlider = jQuery(`<input type="range" min="-${ImageRegionSelectDialog.FINE_RANGE_DEG}" max="${ImageRegionSelectDialog.FINE_RANGE_DEG}" step="0.5" value="0" style="width: 160px;"/>`).appendTo(sliderWrap);
        this._fineSlider.on('input', () => {
            const v = parseFloat(`${this._fineSlider.val() ?? '0'}`) || 0;
            this._fineRotation = v;
            this._redrawAndResetRect();
        });
        this._angleLabel = jQuery('<span class="badge bg-secondary" style="min-width: 60px;">0,0°</span>').appendTo(toolbar);
        const btnReset = jQuery(`<button type="button" class="btn btn-sm btn-link text-muted p-0" title="${options.resetTitle ?? 'Reset to 0°'}"><i class="fas fa-times-circle"/></button>`).appendTo(toolbar);
        btnReset.on('click', () => {
            this._baseRotation = 0;
            this._fineRotation = 0;
            this._fineSlider.val(0);
            this._redrawAndResetRect();
        });
        // ----- Stage + canvas ------------------------------------------
        this._stage = jQuery('<div class="image-region-stage" style="position: relative; margin: 0 auto; user-select: none; touch-action: none; max-width: 100%;"/>').appendTo(body);
        this._canvas = jQuery('<canvas/>').appendTo(this._stage);
        this._canvas.css({
            'display': 'block',
            'max-width': '100%',
            'max-height': '70vh',
            'width': 'auto',
            'height': 'auto',
            'background': '#000',
            'border-radius': '6px',
            'pointer-events': 'none'
        });
        this._sourceImg = new Image();
        this._sourceImg.onload = () => {
            this._redrawAndResetRect();
        };
        const maskCss = {
            'position': 'absolute',
            'background': 'rgba(0,0,0,0.45)',
            'pointer-events': 'none',
            'left': '0',
            'top': '0',
            'width': '0',
            'height': '0'
        };
        this._mask = [
            jQuery('<div/>').css(maskCss).appendTo(this._stage),
            jQuery('<div/>').css(maskCss).appendTo(this._stage),
            jQuery('<div/>').css(maskCss).appendTo(this._stage),
            jQuery('<div/>').css(maskCss).appendTo(this._stage)
        ];
        this._rectEl = jQuery('<div class="image-region-rect"/>').appendTo(this._stage);
        this._rectEl.css({
            'position': 'absolute',
            'border': '2px solid #ffeb3b',
            'box-shadow': '0 0 0 1px rgba(0,0,0,0.5) inset',
            'cursor': 'move'
        });
        this._handles = {
            tl: this._makeHandle('nwse-resize'),
            tr: this._makeHandle('nesw-resize'),
            bl: this._makeHandle('nesw-resize'),
            br: this._makeHandle('nwse-resize')
        };
        this._hint = jQuery(`<p class="text-center text-muted small mt-2 mb-0"><i class="fas fa-info-circle me-1"/>${options.hintText ?? 'Drag a region or grab the corners.'}</p>`).appendTo(body);
        // ----- Footer buttons ------------------------------------------
        const btnCancel = this.addButtonClose(options.cancelLabel ?? 'Cancel');
        btnCancel.setValue(options.cancelLabel ?? 'Cancel', 'fa-times');
        if (options.withFullImageButton !== false) {
            const btnFull = new ButtonDefault_js_1.ButtonDefault({
                title: options.fullImageLabel ?? 'Full image',
                icon: 'fa-image',
                btnClass: ButtonClass_js_1.ButtonClass.default
            });
            btnFull.appendTo(this.getFooter());
            btnFull.setOnClickFn(() => {
                this.hide();
                void this._fireConfirm(null);
            });
        }
        const btnRegion = new ButtonDefault_js_1.ButtonDefault({
            title: options.confirmLabel ?? 'Select region',
            icon: 'fa-crop-alt',
            btnClass: ButtonClass_js_1.ButtonClass.primary
        });
        btnRegion.appendTo(this.getFooter());
        btnRegion.setOnClickFn(() => {
            const region = this._currentRegion();
            this.hide();
            void this._fireConfirm(region);
        });
        // ----- Pointer wiring ------------------------------------------
        this._rectEl.on('pointerdown', (e) => {
            this._onRectPointerDown(e);
        });
        this._stage.on('pointerdown', (e) => {
            this._onStagePointerDown(e);
        });
        this._stage.on('pointermove', (e) => {
            this._onPointerMove(e);
        });
        this._stage.on('pointerup pointercancel', (e) => {
            this._onPointerUp(e);
        });
        if (options.onConfirm !== undefined) {
            this._onConfirm = options.onConfirm;
        }
        if (options.imageSrc !== undefined) {
            this.setImageSrc(options.imageSrc);
        }
    }
    /**
     * Set the image URL to load. Must be called before {@link show}. The canvas
     * renders (and the selection resets to a centered 80%) once it loads.
     * @param {string} src
     */
    setImageSrc(src) {
        this._sourceImg.src = src;
    }
    /**
     * Set the confirm handler.
     * @param {ImageRegionConfirmFn|null} fn
     */
    setOnConfirm(fn) {
        this._onConfirm = fn;
    }
    /**
     * Show the dialog and re-anchor the selection once it is visible.
     */
    show() {
        super.show();
        setTimeout(() => this._redrawAndResetRect(), 100);
    }
    /**
     * Effective rotation (base + fine), normalized to (-180, 180].
     * @protected
     * @returns {number}
     */
    _effectiveRotation() {
        let r = (this._baseRotation + this._fineRotation) % 360;
        if (r > 180) {
            r -= 360;
        }
        else if (r <= -180) {
            r += 360;
        }
        return r;
    }
    /**
     * Apply a new base rotation (rounded into [0, 360)) and redraw.
     * @param {number} deg
     * @protected
     */
    _setBaseRotation(deg) {
        let normalized = deg % 360;
        if (normalized < 0) {
            normalized += 360;
        }
        this._baseRotation = normalized;
        this._redrawAndResetRect();
    }
    /**
     * Update the angle label to the current effective rotation.
     * @protected
     */
    _updateAngleLabel() {
        const angle = this._effectiveRotation();
        const formatted = angle.toFixed(1).replace('.', ',');
        this._angleLabel.text(`${formatted}°`);
    }
    /**
     * Redraw the canvas at the current rotation, then reset the selection to a
     * centered 80% default.
     * @protected
     */
    _redrawAndResetRect() {
        this._updateAngleLabel();
        if (!this._sourceImg.complete || this._sourceImg.naturalWidth === 0) {
            return;
        }
        this._renderCanvas();
        this._initRectToDefault();
    }
    /**
     * Render the source image into the canvas, rotated by the effective angle.
     * The canvas pixel size matches the rotated bounding box, capped to
     * {@link DISPLAY_MAX_EDGE} on the longer edge.
     * @protected
     */
    _renderCanvas() {
        const angleRad = this._effectiveRotation() * Math.PI / 180;
        const srcW = this._sourceImg.naturalWidth;
        const srcH = this._sourceImg.naturalHeight;
        const cosA = Math.abs(Math.cos(angleRad));
        const sinA = Math.abs(Math.sin(angleRad));
        const rotatedW = srcW * cosA + srcH * sinA;
        const rotatedH = srcW * sinA + srcH * cosA;
        const longest = Math.max(rotatedW, rotatedH);
        const scale = longest > ImageRegionSelectDialog.DISPLAY_MAX_EDGE
            ? ImageRegionSelectDialog.DISPLAY_MAX_EDGE / longest
            : 1;
        const canvasW = Math.max(1, Math.round(rotatedW * scale));
        const canvasH = Math.max(1, Math.round(rotatedH * scale));
        const canvasEl = this._canvas[0];
        canvasEl.width = canvasW;
        canvasEl.height = canvasH;
        const ctx = canvasEl.getContext('2d');
        if (ctx === null) {
            return;
        }
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvasW, canvasH);
        ctx.imageSmoothingQuality = 'high';
        ctx.translate(canvasW / 2, canvasH / 2);
        ctx.rotate(angleRad);
        const drawW = srcW * scale;
        const drawH = srcH * scale;
        ctx.drawImage(this._sourceImg, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    /**
     * Build a corner handle element.
     * @param {string} cursor
     * @protected
     * @returns {JQuery}
     */
    _makeHandle(cursor) {
        const handle = jQuery('<div/>').appendTo(this._stage);
        handle.css({
            'position': 'absolute',
            'width': `${ImageRegionSelectDialog.HANDLE_SIZE}px`,
            'height': `${ImageRegionSelectDialog.HANDLE_SIZE}px`,
            'background': '#ffeb3b',
            'border': '2px solid rgba(0,0,0,0.6)',
            'border-radius': '50%',
            'cursor': cursor,
            'touch-action': 'none',
            'box-shadow': '0 1px 3px rgba(0,0,0,0.4)'
        });
        handle.on('pointerdown', (e) => {
            this._onHandlePointerDown(e, handle);
        });
        return handle;
    }
    /**
     * Reset the rect to a centered ~80% selection.
     * @protected
     */
    _initRectToDefault() {
        const stageW = this._stage.width() ?? 0;
        const stageH = this._stage.height() ?? 0;
        if (stageW === 0 || stageH === 0) {
            return;
        }
        const fraction = 0.8;
        const w = stageW * fraction;
        const h = stageH * fraction;
        const x = (stageW - w) / 2;
        const y = (stageH - h) / 2;
        this._setRect({ x, y, w, h });
    }
    /**
     * Apply a new rectangle, clamped to stage bounds and the minimum size.
     * @param {RectPx} rect
     * @protected
     */
    _setRect(rect) {
        const stageW = this._stage.width() ?? 0;
        const stageH = this._stage.height() ?? 0;
        const minW = stageW * ImageRegionSelectDialog.MIN_FRAC;
        const minH = stageH * ImageRegionSelectDialog.MIN_FRAC;
        let x = rect.x;
        let y = rect.y;
        let w = Math.max(minW, rect.w);
        let h = Math.max(minH, rect.h);
        if (x < 0) {
            x = 0;
        }
        if (y < 0) {
            y = 0;
        }
        if (x + w > stageW) {
            w = stageW - x;
        }
        if (y + h > stageH) {
            h = stageH - y;
        }
        this._rect = { x, y, w, h };
        this._renderRect();
    }
    /**
     * Sync the DOM (rect, handles, mask) with `_rect`.
     * @protected
     */
    _renderRect() {
        const r = this._rect;
        const stageW = this._stage.width() ?? 0;
        const stageH = this._stage.height() ?? 0;
        const half = ImageRegionSelectDialog.HANDLE_SIZE / 2;
        this._rectEl.css({
            'left': `${r.x}px`,
            'top': `${r.y}px`,
            'width': `${r.w}px`,
            'height': `${r.h}px`
        });
        this._handles.tl.css({ left: `${r.x - half}px`, top: `${r.y - half}px` });
        this._handles.tr.css({ left: `${r.x + r.w - half}px`, top: `${r.y - half}px` });
        this._handles.bl.css({ left: `${r.x - half}px`, top: `${r.y + r.h - half}px` });
        this._handles.br.css({ left: `${r.x + r.w - half}px`, top: `${r.y + r.h - half}px` });
        this._mask[0].css({ left: '0', top: '0', width: `${stageW}px`, height: `${r.y}px` });
        this._mask[1].css({ left: `${r.x + r.w}px`, top: `${r.y}px`, width: `${stageW - (r.x + r.w)}px`, height: `${r.h}px` });
        this._mask[2].css({ left: '0', top: `${r.y + r.h}px`, width: `${stageW}px`, height: `${stageH - (r.y + r.h)}px` });
        this._mask[3].css({ left: '0', top: `${r.y}px`, width: `${r.x}px`, height: `${r.h}px` });
    }
    /**
     * Translate a pointer event into stage-local coordinates.
     * @param {JQuery.TriggeredEvent} e
     * @protected
     * @returns {{x: number; y: number}}
     */
    _stageCoords(e) {
        const evt = e.originalEvent;
        const stageEl = this._stage[0];
        const rect = stageEl.getBoundingClientRect();
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    _onRectPointerDown(e) {
        e.stopPropagation();
        const evt = e.originalEvent;
        const p = this._stageCoords(e);
        this._drag = {
            kind: 'move',
            offsetX: p.x - this._rect.x,
            offsetY: p.y - this._rect.y
        };
        this._activePointerId = evt.pointerId;
        e.target.setPointerCapture?.(evt.pointerId);
    }
    /**
     * @param {JQuery.TriggeredEvent} e
     * @param {JQuery} handle
     * @protected
     */
    _onHandlePointerDown(e, handle) {
        e.stopPropagation();
        const evt = e.originalEvent;
        let corner = 'br';
        if (handle === this._handles.tl) {
            corner = 'tl';
        }
        else if (handle === this._handles.tr) {
            corner = 'tr';
        }
        else if (handle === this._handles.bl) {
            corner = 'bl';
        }
        this._drag = { kind: 'resize', corner };
        this._activePointerId = evt.pointerId;
        e.target.setPointerCapture?.(evt.pointerId);
    }
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    _onStagePointerDown(e) {
        const evt = e.originalEvent;
        const p = this._stageCoords(e);
        this._drag = { kind: 'create', startX: p.x, startY: p.y };
        this._activePointerId = evt.pointerId;
        e.currentTarget.setPointerCapture?.(evt.pointerId);
        this._setRect({ x: p.x, y: p.y, w: 0, h: 0 });
    }
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    _onPointerMove(e) {
        if (this._drag.kind === 'none') {
            return;
        }
        const p = this._stageCoords(e);
        if (this._drag.kind === 'move') {
            this._setRect({
                x: p.x - this._drag.offsetX,
                y: p.y - this._drag.offsetY,
                w: this._rect.w,
                h: this._rect.h
            });
            return;
        }
        if (this._drag.kind === 'create') {
            const x = Math.min(p.x, this._drag.startX);
            const y = Math.min(p.y, this._drag.startY);
            const w = Math.abs(p.x - this._drag.startX);
            const h = Math.abs(p.y - this._drag.startY);
            this._setRect({ x, y, w, h });
            return;
        }
        if (this._drag.kind === 'resize') {
            const r = this._rect;
            const x1 = r.x;
            const y1 = r.y;
            const x2 = r.x + r.w;
            const y2 = r.y + r.h;
            let nx1 = x1;
            let ny1 = y1;
            let nx2 = x2;
            let ny2 = y2;
            switch (this._drag.corner) {
                case 'tl':
                    nx1 = p.x;
                    ny1 = p.y;
                    break;
                case 'tr':
                    nx2 = p.x;
                    ny1 = p.y;
                    break;
                case 'bl':
                    nx1 = p.x;
                    ny2 = p.y;
                    break;
                case 'br':
                    nx2 = p.x;
                    ny2 = p.y;
                    break;
            }
            const newX = Math.min(nx1, nx2);
            const newY = Math.min(ny1, ny2);
            const newW = Math.abs(nx2 - nx1);
            const newH = Math.abs(ny2 - ny1);
            this._setRect({ x: newX, y: newY, w: newW, h: newH });
        }
    }
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    _onPointerUp(e) {
        if (this._drag.kind === 'none') {
            return;
        }
        if (this._activePointerId !== null) {
            try {
                e.currentTarget.releasePointerCapture?.(this._activePointerId);
            }
            catch (err) {
                // Ignore — capture might already be lost.
            }
            this._activePointerId = null;
        }
        // A click without a drag (create mode, ~0 size) resets to the default.
        if (this._drag.kind === 'create'
            && (this._rect.w < (this._stage.width() ?? 0) * ImageRegionSelectDialog.MIN_FRAC
                || this._rect.h < (this._stage.height() ?? 0) * ImageRegionSelectDialog.MIN_FRAC)) {
            this._initRectToDefault();
        }
        this._drag = { kind: 'none' };
    }
    /**
     * Compute the current rect as a normalized 0..1 region against the stage.
     * @protected
     * @returns {ImageRegion}
     */
    _currentRegion() {
        const stageW = this._stage.width() ?? 1;
        const stageH = this._stage.height() ?? 1;
        const r = this._rect;
        return {
            x: r.x / stageW,
            y: r.y / stageH,
            w: r.w / stageW,
            h: r.h / stageH
        };
    }
    /**
     * Fire the confirm handler.
     * @param {ImageRegion|null} region
     * @protected
     */
    async _fireConfirm(region) {
        if (this._onConfirm !== null) {
            await this._onConfirm({ region, rotation: this._effectiveRotation() });
        }
    }
}
exports.ImageRegionSelectDialog = ImageRegionSelectDialog;
