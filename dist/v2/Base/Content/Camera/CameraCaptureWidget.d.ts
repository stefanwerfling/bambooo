import { Widget, WidgetOptions } from '../../Widget.js';
import { ButtonDefault } from '../Button/ButtonDefault.js';
import { Select } from '../Form/Select.js';
import { Switch } from '../Form/Switch.js';
/**
 * Called once the user takes a picture. The widget produces a JPEG File (with a
 * synthetic camera-timestamp filename) and hands it off to the caller.
 */
export type CameraCaptureFn = (file: File) => Promise<void> | void;
/**
 * Internal zoom mode.
 * - hardware: `applyConstraints({advanced:[{zoom}]})` on the video track.
 * - digital:  CSS `transform: scale()` on the `<video>` + a matching canvas crop
 *   at capture time, so what the user sees is what gets uploaded.
 */
type ZoomMode = 'hardware' | 'digital';
/**
 * CameraCaptureWidget options
 */
export type CameraCaptureWidgetOptions = WidgetOptions & {
    /**
     * On-capture callback (receives a JPEG File).
     * @member {CameraCaptureFn}
     */
    onCapture?: CameraCaptureFn;
    /**
     * getUserMedia width hint. Default: 1920.
     * @member {number}
     */
    widthHint?: number;
    /**
     * getUserMedia height hint. Default: 1080.
     * @member {number}
     */
    heightHint?: number;
    /**
     * JPEG quality for `canvas.toBlob`. Default: 0.92.
     * @member {number}
     */
    jpegQuality?: number;
    /**
     * Camera-select label. Default: 'Camera'.
     * @member {string}
     */
    cameraLabel?: string;
    /**
     * Zoom label. Default: 'Zoom'.
     * @member {string}
     */
    zoomLabel?: string;
    /**
     * Autofocus switch label. Default: 'Autofocus'.
     * @member {string}
     */
    autofocusLabel?: string;
    /**
     * Tap-to-focus hint. Default: 'Tap image to focus'.
     * @member {string}
     */
    tapFocusHint?: string;
    /**
     * Capture button label. Default: 'Capture'.
     * @member {string}
     */
    captureLabel?: string;
    /**
     * Permission-denied status text. Default: 'Camera permission denied'.
     * @member {string}
     */
    permissionDeniedText?: string;
    /**
     * No-camera status text. Default: 'No camera available'.
     * @member {string}
     */
    noCameraText?: string;
};
/**
 * CameraCaptureWidget — live `<video>` preview + capture button, with optional
 * zoom and focus controls layered on top depending on what the camera reports
 * via `getCapabilities()`.
 *
 * Hardware zoom (mobile rear cameras) drives an `applyConstraints` slider;
 * otherwise a digital-zoom fallback (CSS transform + canvas crop) is offered.
 * A `continuous` focus capability renders an auto-focus switch; `manual`/
 * `single-shot` + `pointsOfInterest` enables tap-to-focus. Multiple cameras are
 * offered via a select, preferring the rear ("environment") camera.
 *
 * The widget owns the `MediaStream` — {@link start} opens it, {@link stop}
 * releases the tracks (the enclosing dialog should call `stop()` on hide).
 * Domain-free: all labels are options (English defaults). Generalized from
 * kavula's CameraCaptureWidget.
 */
export declare class CameraCaptureWidget extends Widget {
    /**
     * default getUserMedia width hint
     */
    static DEFAULT_WIDTH_HINT: number;
    /**
     * default getUserMedia height hint
     */
    static DEFAULT_HEIGHT_HINT: number;
    /**
     * default JPEG quality for canvas.toBlob
     */
    static DEFAULT_JPEG_QUALITY: number;
    /**
     * digital-zoom minimum
     */
    static DIGITAL_ZOOM_MIN: number;
    /**
     * digital-zoom maximum
     */
    static DIGITAL_ZOOM_MAX: number;
    /**
     * digital-zoom step
     */
    static DIGITAL_ZOOM_STEP: number;
    /**
     * ± button step factor relative to the slider step
     */
    static ZOOM_BUTTON_STEP_FACTOR: number;
    /**
     * camera select
     * @protected
     * @member {Select}
     */
    protected _selectCameras: Select;
    /**
     * stable wrapper for the `<video>` element
     * @protected
     * @member {JQuery}
     */
    protected _videoFrame: JQuery;
    /**
     * current `<video>` element
     * @protected
     * @member {JQuery<HTMLVideoElement>|null}
     */
    protected _video: JQuery<HTMLVideoElement> | null;
    /**
     * active media stream
     * @protected
     * @member {MediaStream|null}
     */
    protected _stream: MediaStream | null;
    /**
     * capture button
     * @protected
     * @member {ButtonDefault}
     */
    protected _captureButton: ButtonDefault;
    /**
     * status hint line
     * @protected
     * @member {JQuery}
     */
    protected _statusMessage: JQuery;
    /**
     * selected camera device id
     * @protected
     * @member {string}
     */
    protected _selectedCameraId: string;
    /**
     * on-capture callback
     * @protected
     * @member {CameraCaptureFn|null}
     */
    protected _onCapture: CameraCaptureFn | null;
    /**
     * zoom controls container
     * @protected
     * @member {JQuery}
     */
    protected _zoomRow: JQuery;
    /**
     * range slider
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _zoomSlider: JQuery<HTMLInputElement>;
    /**
     * current-zoom label
     * @protected
     * @member {JQuery}
     */
    protected _zoomValueLabel: JQuery;
    /**
     * focus controls container
     * @protected
     * @member {JQuery}
     */
    protected _focusRow: JQuery;
    /**
     * auto-focus toggle
     * @protected
     * @member {Switch}
     */
    protected _autoFocusSwitch: Switch;
    /**
     * tap-to-focus hint
     * @protected
     * @member {JQuery}
     */
    protected _tapFocusHint: JQuery;
    /**
     * width hint
     * @protected
     * @member {number}
     */
    protected _widthHint: number;
    /**
     * height hint
     * @protected
     * @member {number}
     */
    protected _heightHint: number;
    /**
     * JPEG quality
     * @protected
     * @member {number}
     */
    protected _jpegQuality: number;
    /**
     * permission-denied text
     * @protected
     * @member {string}
     */
    protected _permissionDeniedText: string;
    /**
     * no-camera text
     * @protected
     * @member {string}
     */
    protected _noCameraText: string;
    /**
     * zoom mode for the current stream
     * @protected
     * @member {ZoomMode}
     */
    protected _zoomMode: ZoomMode;
    /**
     * active zoom minimum
     * @protected
     * @member {number}
     */
    protected _zoomMin: number;
    /**
     * active zoom maximum
     * @protected
     * @member {number}
     */
    protected _zoomMax: number;
    /**
     * active zoom step
     * @protected
     * @member {number}
     */
    protected _zoomStep: number;
    /**
     * currently applied zoom value
     * @protected
     * @member {number}
     */
    protected _zoomCurrent: number;
    /**
     * tap-to-focus supported
     * @protected
     * @member {boolean}
     */
    protected _supportsTapFocus: boolean;
    /**
     * any focus mode supported
     * @protected
     * @member {boolean}
     */
    protected _supportsAnyFocus: boolean;
    /**
     * continuous focus supported
     * @protected
     * @member {boolean}
     */
    protected _supportsContinuousFocus: boolean;
    /**
     * auto-focus switch state
     * @protected
     * @member {boolean}
     */
    protected _autoFocusEnabled: boolean;
    /**
     * unique id suffix for nested controls
     * @protected
     * @member {string}
     */
    protected _idSuffix: string;
    /**
     * Constructor
     * @param {CameraCaptureWidgetOptions} opt
     */
    constructor(opt?: CameraCaptureWidgetOptions);
    /**
     * Set the on-capture callback (receives a JPEG File ready for upload).
     * @param {CameraCaptureFn|null} fn
     */
    setOnCapture(fn: CameraCaptureFn | null): void;
    /**
     * Initialize the camera list and open the first available device. Surfaces
     * a status message when permission was denied or no camera is present.
     */
    start(): Promise<void>;
    /**
     * Release the active stream and remove the `<video>` element. Idempotent.
     */
    stop(): void;
    /**
     * (Re-)open the stream for the selected camera and (re-)init the
     * capability-driven controls.
     * @protected
     */
    protected _startStream(): Promise<void>;
    /**
     * Inspect the active track and (re-)configure the zoom + focus UI to match
     * what the camera supports. Called on every camera switch.
     * @protected
     */
    protected _initCapabilityControls(): void;
    /**
     * Apply a zoom value (clamped) via the active mode and update the UI.
     * @param {number} value
     * @protected
     */
    protected _applyZoom(value: number): void;
    /**
     * Step the zoom by `direction` × button step (used by the ± buttons).
     * @param {number} direction
     * @protected
     */
    protected _stepZoom(direction: number): void;
    /**
     * Apply hardware zoom via `applyConstraints`; failure downgrades to digital.
     * @param {number} value
     * @protected
     */
    protected _applyHardwareZoom(value: number): Promise<void>;
    /**
     * Apply digital zoom via CSS transform on the `<video>`.
     * @param {number} value
     * @protected
     */
    protected _applyDigitalZoom(value: number): void;
    /**
     * Reset video element transform (used on stream restart).
     * @protected
     */
    protected _resetVideoTransform(): void;
    /**
     * Refresh the "2.0×" label next to the slider.
     * @protected
     */
    protected _updateZoomLabel(): void;
    /**
     * Apply a focus mode via `applyConstraints` (best-effort).
     * @param {'continuous'|'manual'|'single-shot'} mode
     * @protected
     */
    protected _applyFocusMode(mode: 'continuous' | 'manual' | 'single-shot'): Promise<void>;
    /**
     * Tap-to-focus handler. Computes the normalized point-of-interest in
     * video-source coordinates (compensating for digital zoom) and submits a
     * single-shot focus request.
     * @param {JQuery.ClickEvent} e
     * @protected
     */
    protected _handleTapFocus(e: JQuery.ClickEvent): void;
    /**
     * Submit a points-of-interest + single-shot focus constraint.
     * @param {number} x
     * @param {number} y
     * @protected
     */
    protected _applyTapFocus(x: number, y: number): Promise<void>;
    /**
     * Briefly show a focus ring at the given frame coordinates.
     * @param {number} x
     * @param {number} y
     * @protected
     */
    protected _showFocusRing(x: number, y: number): void;
    /**
     * Grab a frame, encode as JPEG, hand it to the on-capture callback. Digital
     * zoom crops the canvas to the centered 1/zoom region.
     * @protected
     */
    protected _capture(): Promise<void>;
    /**
     * Toggle the capture button's enabled state.
     * @param {boolean} enabled
     * @protected
     */
    protected _setCaptureButtonEnabled(enabled: boolean): void;
    /**
     * Show a status/error line under the video frame.
     * @param {string} message
     * @protected
     */
    protected _setStatus(message: string): void;
    /**
     * Clear the status line.
     * @protected
     */
    protected _clearStatus(): void;
}
export {};
