import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog.js';
/**
 * A normalized (0..1) rectangle against the displayed image.
 */
export interface ImageRegion {
    x: number;
    y: number;
    w: number;
    h: number;
}
/**
 * Result handed back when the user confirms the dialog.
 *  - `region` — the normalized crop, or `null` for the explicit "full image".
 *  - `rotation` — effective rotation in degrees (positive = clockwise visual).
 */
export interface ImageRegionSelectResult {
    region: ImageRegion | null;
    rotation: number;
}
/**
 * Called once the user confirms (region or full-image).
 */
export type ImageRegionConfirmFn = (result: ImageRegionSelectResult) => Promise<void> | void;
/**
 * Possible drag interactions handled by the pointer-event listeners.
 */
type DragMode = {
    kind: 'none';
} | {
    kind: 'create';
    startX: number;
    startY: number;
} | {
    kind: 'move';
    offsetX: number;
    offsetY: number;
} | {
    kind: 'resize';
    corner: 'tl' | 'tr' | 'bl' | 'br';
};
/**
 * Internal rectangle in CSS pixel space relative to the stage.
 */
interface RectPx {
    x: number;
    y: number;
    w: number;
    h: number;
}
/**
 * ImageRegionSelectDialog options
 */
export type ImageRegionSelectDialogOptions = ModalDialogOptions & {
    /**
     * Image URL to load immediately.
     * @member {string}
     */
    imageSrc?: string;
    /**
     * Confirm handler.
     * @member {ImageRegionConfirmFn}
     */
    onConfirm?: ImageRegionConfirmFn;
    /**
     * Render the "full image" footer button. Default: true.
     * @member {boolean}
     */
    withFullImageButton?: boolean;
    /**
     * Rotate-left button title. Default: 'Rotate left 90°'.
     * @member {string}
     */
    rotateLeftTitle?: string;
    /**
     * Rotate-right button title. Default: 'Rotate right 90°'.
     * @member {string}
     */
    rotateRightTitle?: string;
    /**
     * Fine-rotation label. Default: 'Fine'.
     * @member {string}
     */
    fineLabel?: string;
    /**
     * Reset-rotation button title. Default: 'Reset to 0°'.
     * @member {string}
     */
    resetTitle?: string;
    /**
     * Hint text below the stage. Default: 'Drag a region or grab the corners.'.
     * @member {string}
     */
    hintText?: string;
    /**
     * Cancel button label. Default: 'Cancel'.
     * @member {string}
     */
    cancelLabel?: string;
    /**
     * Full-image button label. Default: 'Full image'.
     * @member {string}
     */
    fullImageLabel?: string;
    /**
     * Confirm (region) button label. Default: 'Select region'.
     * @member {string}
     */
    confirmLabel?: string;
};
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
export declare class ImageRegionSelectDialog extends ModalDialog {
    /**
     * Minimum selection size as a fraction of the displayed canvas.
     */
    static MIN_FRAC: number;
    /**
     * Size of the corner resize handles in CSS pixels.
     */
    static HANDLE_SIZE: number;
    /**
     * Max edge length of the display canvas in CSS pixels.
     */
    static DISPLAY_MAX_EDGE: number;
    /**
     * Range of the fine rotation slider in degrees (centered around 0).
     */
    static FINE_RANGE_DEG: number;
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
    /**
     * off-screen source image
     * @protected
     * @member {HTMLImageElement}
     */
    protected _sourceImg: HTMLImageElement;
    /**
     * stage containing the canvas + overlays
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _stage: JQuery<HTMLDivElement>;
    /**
     * canvas showing the rotated image
     * @protected
     * @member {JQuery<HTMLCanvasElement>}
     */
    protected _canvas: JQuery<HTMLCanvasElement>;
    /**
     * the four darken-outside mask rectangles (top/right/bottom/left)
     * @protected
     * @member {[JQuery, JQuery, JQuery, JQuery]}
     */
    protected _mask: [JQuery, JQuery, JQuery, JQuery];
    /**
     * selection rectangle outline
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _rectEl: JQuery<HTMLDivElement>;
    /**
     * corner handle elements
     * @protected
     * @member {{tl: JQuery; tr: JQuery; bl: JQuery; br: JQuery}}
     */
    protected _handles: {
        tl: JQuery;
        tr: JQuery;
        bl: JQuery;
        br: JQuery;
    };
    /**
     * hint text below the stage
     * @protected
     * @member {JQuery}
     */
    protected _hint: JQuery;
    /**
     * current selection rectangle in CSS pixels
     * @protected
     * @member {RectPx}
     */
    protected _rect: RectPx;
    /**
     * current drag mode
     * @protected
     * @member {DragMode}
     */
    protected _drag: DragMode;
    /**
     * active drag pointer id
     * @protected
     * @member {number|null}
     */
    protected _activePointerId: number | null;
    /**
     * confirm handler
     * @protected
     * @member {ImageRegionConfirmFn|null}
     */
    protected _onConfirm: ImageRegionConfirmFn | null;
    /**
     * base rotation (multiple of 90) in [0, 360)
     * @protected
     * @member {number}
     */
    protected _baseRotation: number;
    /**
     * fine rotation in degrees (±FINE_RANGE_DEG)
     * @protected
     * @member {number}
     */
    protected _fineRotation: number;
    /**
     * live effective-angle readout
     * @protected
     * @member {JQuery}
     */
    protected _angleLabel: JQuery;
    /**
     * fine rotation slider
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _fineSlider: JQuery<HTMLInputElement>;
    /**
     * Constructor
     * @param {ImageRegionSelectDialogOptions} opt
     */
    constructor(opt?: ImageRegionSelectDialogOptions);
    /**
     * Set the image URL to load. Must be called before {@link show}. The canvas
     * renders (and the selection resets to a centered 80%) once it loads.
     * @param {string} src
     */
    setImageSrc(src: string): void;
    /**
     * Set the confirm handler.
     * @param {ImageRegionConfirmFn|null} fn
     */
    setOnConfirm(fn: ImageRegionConfirmFn | null): void;
    /**
     * Show the dialog and re-anchor the selection once it is visible.
     */
    show(): void;
    /**
     * Effective rotation (base + fine), normalized to (-180, 180].
     * @protected
     * @returns {number}
     */
    protected _effectiveRotation(): number;
    /**
     * Apply a new base rotation (rounded into [0, 360)) and redraw.
     * @param {number} deg
     * @protected
     */
    protected _setBaseRotation(deg: number): void;
    /**
     * Update the angle label to the current effective rotation.
     * @protected
     */
    protected _updateAngleLabel(): void;
    /**
     * Redraw the canvas at the current rotation, then reset the selection to a
     * centered 80% default.
     * @protected
     */
    protected _redrawAndResetRect(): void;
    /**
     * Render the source image into the canvas, rotated by the effective angle.
     * The canvas pixel size matches the rotated bounding box, capped to
     * {@link DISPLAY_MAX_EDGE} on the longer edge.
     * @protected
     */
    protected _renderCanvas(): void;
    /**
     * Build a corner handle element.
     * @param {string} cursor
     * @protected
     * @returns {JQuery}
     */
    protected _makeHandle(cursor: string): JQuery;
    /**
     * Reset the rect to a centered ~80% selection.
     * @protected
     */
    protected _initRectToDefault(): void;
    /**
     * Apply a new rectangle, clamped to stage bounds and the minimum size.
     * @param {RectPx} rect
     * @protected
     */
    protected _setRect(rect: RectPx): void;
    /**
     * Sync the DOM (rect, handles, mask) with `_rect`.
     * @protected
     */
    protected _renderRect(): void;
    /**
     * Translate a pointer event into stage-local coordinates.
     * @param {JQuery.TriggeredEvent} e
     * @protected
     * @returns {{x: number; y: number}}
     */
    protected _stageCoords(e: JQuery.TriggeredEvent): {
        x: number;
        y: number;
    };
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    protected _onRectPointerDown(e: JQuery.TriggeredEvent): void;
    /**
     * @param {JQuery.TriggeredEvent} e
     * @param {JQuery} handle
     * @protected
     */
    protected _onHandlePointerDown(e: JQuery.TriggeredEvent, handle: JQuery): void;
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    protected _onStagePointerDown(e: JQuery.TriggeredEvent): void;
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    protected _onPointerMove(e: JQuery.TriggeredEvent): void;
    /**
     * @param {JQuery.TriggeredEvent} e
     * @protected
     */
    protected _onPointerUp(e: JQuery.TriggeredEvent): void;
    /**
     * Compute the current rect as a normalized 0..1 region against the stage.
     * @protected
     * @returns {ImageRegion}
     */
    protected _currentRegion(): ImageRegion;
    /**
     * Fire the confirm handler.
     * @param {ImageRegion|null} region
     * @protected
     */
    protected _fireConfirm(region: ImageRegion | null): Promise<void>;
}
export {};
