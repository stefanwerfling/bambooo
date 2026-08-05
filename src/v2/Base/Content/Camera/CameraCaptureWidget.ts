import {Widget, WidgetOptions} from '../../Widget.js';
import {ButtonShape} from '../Form/Button.js';
import {ButtonClass} from '../Button/ButtonClass.js';
import {ButtonDefault} from '../Button/ButtonDefault.js';
import {FormGroup} from '../Form/FormGroup.js';
import {Select} from '../Form/Select.js';
import {Switch} from '../Form/Switch.js';

/**
 * Called once the user takes a picture. The widget produces a JPEG File (with a
 * synthetic camera-timestamp filename) and hands it off to the caller.
 */
export type CameraCaptureFn = (file: File) => Promise<void>|void;

/**
 * The standard DOM lib hasn't caught up with the Media Capture Image spec —
 * `zoom`, `focusMode` and `pointsOfInterest` exist in shipping browsers but are
 * absent from {@link MediaTrackCapabilities} / {@link MediaTrackConstraintSet}.
 * Extended locally so the rest of the widget stays typed.
 */
interface ExtendedMediaTrackCapabilities extends MediaTrackCapabilities {
    zoom?: {min: number; max: number; step: number};
    focusMode?: string[];
    pointsOfInterest?: unknown;
}

interface ExtendedMediaTrackConstraintSet extends MediaTrackConstraintSet {
    zoom?: number;
    focusMode?: string;
    pointsOfInterest?: Array<{x: number; y: number}>;
}

/**
 * Internal zoom mode.
 * - hardware: `applyConstraints({advanced:[{zoom}]})` on the video track.
 * - digital:  CSS `transform: scale()` on the `<video>` + a matching canvas crop
 *   at capture time, so what the user sees is what gets uploaded.
 */
type ZoomMode = 'hardware'|'digital';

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
export class CameraCaptureWidget extends Widget {

    /**
     * default getUserMedia width hint
     */
    public static DEFAULT_WIDTH_HINT = 1920;

    /**
     * default getUserMedia height hint
     */
    public static DEFAULT_HEIGHT_HINT = 1080;

    /**
     * default JPEG quality for canvas.toBlob
     */
    public static DEFAULT_JPEG_QUALITY = 0.92;

    /**
     * digital-zoom minimum
     */
    public static DIGITAL_ZOOM_MIN = 1.0;

    /**
     * digital-zoom maximum
     */
    public static DIGITAL_ZOOM_MAX = 4.0;

    /**
     * digital-zoom step
     */
    public static DIGITAL_ZOOM_STEP = 0.1;

    /**
     * ± button step factor relative to the slider step
     */
    public static ZOOM_BUTTON_STEP_FACTOR = 4;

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
    protected _video: JQuery<HTMLVideoElement>|null = null;

    /**
     * active media stream
     * @protected
     * @member {MediaStream|null}
     */
    protected _stream: MediaStream|null = null;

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
    protected _selectedCameraId: string = '';

    /**
     * on-capture callback
     * @protected
     * @member {CameraCaptureFn|null}
     */
    protected _onCapture: CameraCaptureFn|null = null;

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
    protected _zoomMode: ZoomMode = 'digital';

    /**
     * active zoom minimum
     * @protected
     * @member {number}
     */
    protected _zoomMin: number = CameraCaptureWidget.DIGITAL_ZOOM_MIN;

    /**
     * active zoom maximum
     * @protected
     * @member {number}
     */
    protected _zoomMax: number = CameraCaptureWidget.DIGITAL_ZOOM_MAX;

    /**
     * active zoom step
     * @protected
     * @member {number}
     */
    protected _zoomStep: number = CameraCaptureWidget.DIGITAL_ZOOM_STEP;

    /**
     * currently applied zoom value
     * @protected
     * @member {number}
     */
    protected _zoomCurrent: number = 1.0;

    /**
     * tap-to-focus supported
     * @protected
     * @member {boolean}
     */
    protected _supportsTapFocus: boolean = false;

    /**
     * any focus mode supported
     * @protected
     * @member {boolean}
     */
    protected _supportsAnyFocus: boolean = false;

    /**
     * continuous focus supported
     * @protected
     * @member {boolean}
     */
    protected _supportsContinuousFocus: boolean = false;

    /**
     * auto-focus switch state
     * @protected
     * @member {boolean}
     */
    protected _autoFocusEnabled: boolean = true;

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
    public constructor(opt?: CameraCaptureWidgetOptions) {
        let options: CameraCaptureWidgetOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._idSuffix = this._uniqId();
        this._widthHint = options.widthHint ?? CameraCaptureWidget.DEFAULT_WIDTH_HINT;
        this._heightHint = options.heightHint ?? CameraCaptureWidget.DEFAULT_HEIGHT_HINT;
        this._jpegQuality = options.jpegQuality ?? CameraCaptureWidget.DEFAULT_JPEG_QUALITY;
        this._permissionDeniedText = options.permissionDeniedText ?? 'Camera permission denied';
        this._noCameraText = options.noCameraText ?? 'No camera available';

        if (options.onCapture !== undefined) {
            this._onCapture = options.onCapture;
        }

        const groupCamera = new FormGroup({label: options.cameraLabel ?? 'Camera'});
        groupCamera.appendTo(this._element);

        this._selectCameras = new Select({});
        this._selectCameras.appendTo(groupCamera);
        this._selectCameras.setChangeFn((cameraId): void => {
            this._selectedCameraId = `${cameraId}`;
            void this._startStream();
        });

        this._videoFrame = jQuery('<div class="text-center"/>').appendTo(this._element);
        this._videoFrame.css({
            'margin': '0.75rem auto',
            'max-width': '480px',
            'position': 'relative',
            'overflow': 'hidden'
        });

        // ----- Zoom row ------------------------------------------------
        this._zoomRow = jQuery('<div class="d-flex align-items-center mt-2" style="gap:0.5rem; max-width: 480px; margin: 0.5rem auto 0; display:none;"/>').appendTo(this._element);

        const zoomLabel = jQuery('<small class="text-muted" style="min-width:3.5rem;"/>').appendTo(this._zoomRow);
        zoomLabel.append(jQuery('<i class="fas fa-search-plus me-1"/>'));
        zoomLabel.append(document.createTextNode(options.zoomLabel ?? 'Zoom'));

        const zoomMinusBtn = new ButtonDefault({
            icon: 'fa-minus',
            btnClass: ButtonClass.default
        });
        zoomMinusBtn.appendTo(this._zoomRow);
        zoomMinusBtn.setOnClickFn((): void => {
            this._stepZoom(-1);
        });

        this._zoomSlider = jQuery<HTMLInputElement>(
            `<input type="range" class="form-range flex-grow-1" min="1" max="4" step="0.1" value="1" id="cameraZoom_${this._idSuffix}"/>`
        ).appendTo(this._zoomRow);
        this._zoomSlider.css({'flex': '1 1 auto'});
        this._zoomSlider.on('input', (): void => {
            const v = parseFloat(`${this._zoomSlider.val()}`);
            this._applyZoom(v);
        });

        const zoomPlusBtn = new ButtonDefault({
            icon: 'fa-plus',
            btnClass: ButtonClass.default
        });
        zoomPlusBtn.appendTo(this._zoomRow);
        zoomPlusBtn.setOnClickFn((): void => {
            this._stepZoom(+1);
        });

        this._zoomValueLabel = jQuery('<small class="text-muted text-end" style="min-width:3rem;">1.0&times;</small>').appendTo(this._zoomRow);

        // ----- Focus row -----------------------------------------------
        this._focusRow = jQuery('<div class="d-flex align-items-center mt-2" style="gap:0.75rem; max-width: 480px; margin: 0.5rem auto 0; display:none;"/>').appendTo(this._element);

        const focusGroup = new FormGroup({label: ''});
        focusGroup.appendTo(this._focusRow);
        focusGroup.getElement().css({'margin-bottom': '0'});

        this._autoFocusSwitch = new Switch({
            label: options.autofocusLabel ?? 'Autofocus'
        });
        this._autoFocusSwitch.appendTo(focusGroup);
        this._autoFocusSwitch.setEnable(true);
        this._autoFocusSwitch.setChangeFn((value): void => {
            this._autoFocusEnabled = value;
            void this._applyFocusMode(value ? 'continuous' : 'manual');
        });

        this._tapFocusHint = jQuery(
            `<small class="text-muted ms-2" style="display:none;"><i class="fas fa-hand-pointer me-1"/>${options.tapFocusHint ?? 'Tap image to focus'}</small>`
        ).appendTo(this._focusRow);

        // ----- Status + capture ----------------------------------------
        this._statusMessage = jQuery('<p class="text-center text-muted small mt-2 mb-0"/>').appendTo(this._element);

        const actionRow = jQuery('<div class="text-center mt-3"/>').appendTo(this._element);
        this._captureButton = new ButtonDefault({
            title: options.captureLabel ?? 'Capture',
            icon: 'fa-camera',
            btnClass: ButtonClass.primary,
            shape: ButtonShape.flat
        });
        this._captureButton.appendTo(actionRow);
        this._captureButton.setOnClickFn((): void => {
            void this._capture();
        });
        this._setCaptureButtonEnabled(false);
    }

    /**
     * Set the on-capture callback (receives a JPEG File ready for upload).
     * @param {CameraCaptureFn|null} fn
     */
    public setOnCapture(fn: CameraCaptureFn|null): void {
        this._onCapture = fn;
    }

    /**
     * Initialize the camera list and open the first available device. Surfaces
     * a status message when permission was denied or no camera is present.
     */
    public async start(): Promise<void> {
        try {
            // A permission probe is required before enumerateDevices hands out
            // human-readable labels in most browsers; facingMode:environment
            // hints mobile devices to prefer the rear camera.
            const probe = await navigator.mediaDevices.getUserMedia({
                video: {facingMode: 'environment'}
            });
            probe.getTracks().forEach((t): void => t.stop());
        } catch (e) {
            this._setStatus(this._permissionDeniedText);
            return;
        }

        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter((d): boolean => d.kind === 'videoinput');

        if (cameras.length === 0) {
            this._setStatus(this._noCameraText);
            return;
        }

        this._selectCameras.clearValues();

        for (let i = 0; i < cameras.length; i++) {
            const cam = cameras[i];
            this._selectCameras.addValue({
                key: cam.deviceId,
                value: cam.label && cam.label !== '' ? cam.label : `Camera ${i + 1}`
            });
        }

        // Heuristic: prefer the rear camera by label.
        let preferred = cameras[0];

        for (const cam of cameras) {
            if (/back|rear|environment/i.test(cam.label)) {
                preferred = cam;
                break;
            }
        }

        this._selectedCameraId = preferred.deviceId;
        this._selectCameras.setSelectedValue(this._selectedCameraId);

        await this._startStream();
    }

    /**
     * Release the active stream and remove the `<video>` element. Idempotent.
     */
    public stop(): void {
        if (this._stream !== null) {
            this._stream.getTracks().forEach((t): void => t.stop());
            this._stream = null;
        }

        if (this._video !== null) {
            this._video.remove();
            this._video = null;
        }

        this._zoomRow.hide();
        this._focusRow.hide();
        this._setCaptureButtonEnabled(false);
    }

    /**
     * (Re-)open the stream for the selected camera and (re-)init the
     * capability-driven controls.
     * @protected
     */
    protected async _startStream(): Promise<void> {
        if (this._stream !== null) {
            this._stream.getTracks().forEach((t): void => t.stop());
            this._stream = null;
        }

        try {
            const videoConstraints: MediaTrackConstraints = {
                width: {ideal: this._widthHint},
                height: {ideal: this._heightHint}
            };

            if (this._selectedCameraId !== '') {
                videoConstraints.deviceId = {exact: this._selectedCameraId};
            } else {
                videoConstraints.facingMode = 'environment';
            }

            this._stream = await navigator.mediaDevices.getUserMedia({video: videoConstraints});
        } catch (e) {
            this._setStatus(this._permissionDeniedText);
            this._setCaptureButtonEnabled(false);
            return;
        }

        if (this._video !== null) {
            this._video.remove();
            this._video = null;
        }

        this._video = jQuery<HTMLVideoElement>(
            '<video autoplay playsinline muted></video>'
        ).appendTo(this._videoFrame);
        this._video.css({
            'width': '100%',
            'max-width': '480px',
            'aspect-ratio': '4 / 3',
            'border-radius': '8px',
            'background': '#000',
            'display': 'block',
            'margin': '0 auto',
            'box-shadow': '0 2px 10px rgba(0, 0, 0, 0.15)',
            'object-fit': 'cover',
            'transform-origin': 'center center',
            'touch-action': 'manipulation'
        });

        const videoEl = this._video[0];
        videoEl.srcObject = this._stream;

        try {
            await videoEl.play();
        } catch (e) {
            // Autoplay was blocked; the element is still visible.
            console.warn('Camera video play() failed:', e);
        }

        this._initCapabilityControls();

        this._clearStatus();
        this._setCaptureButtonEnabled(true);
    }

    /**
     * Inspect the active track and (re-)configure the zoom + focus UI to match
     * what the camera supports. Called on every camera switch.
     * @protected
     */
    protected _initCapabilityControls(): void {
        if (this._stream === null) {
            return;
        }

        const track = this._stream.getVideoTracks()[0];

        if (!track) {
            return;
        }

        const caps = (typeof track.getCapabilities === 'function'
            ? track.getCapabilities()
            : {}) as ExtendedMediaTrackCapabilities;

        // ---- Zoom -----------------------------------------------------
        if (caps.zoom && Number.isFinite(caps.zoom.min) && Number.isFinite(caps.zoom.max) && caps.zoom.max > caps.zoom.min) {
            this._zoomMode = 'hardware';
            this._zoomMin = caps.zoom.min;
            this._zoomMax = caps.zoom.max;
            this._zoomStep = caps.zoom.step && caps.zoom.step > 0 ? caps.zoom.step : 0.1;
        } else {
            this._zoomMode = 'digital';
            this._zoomMin = CameraCaptureWidget.DIGITAL_ZOOM_MIN;
            this._zoomMax = CameraCaptureWidget.DIGITAL_ZOOM_MAX;
            this._zoomStep = CameraCaptureWidget.DIGITAL_ZOOM_STEP;
        }

        this._zoomCurrent = this._zoomMin;
        this._zoomSlider.attr('min', `${this._zoomMin}`);
        this._zoomSlider.attr('max', `${this._zoomMax}`);
        this._zoomSlider.attr('step', `${this._zoomStep}`);
        this._zoomSlider.val(this._zoomMin);
        this._updateZoomLabel();
        this._resetVideoTransform();
        this._zoomRow.css('display', '');

        // ---- Focus ----------------------------------------------------
        const focusModes = Array.isArray(caps.focusMode) ? caps.focusMode : [];
        this._supportsContinuousFocus = focusModes.includes('continuous');
        const supportsManualFocus = focusModes.includes('manual') || focusModes.includes('single-shot');
        this._supportsTapFocus = supportsManualFocus && caps.pointsOfInterest !== undefined;
        this._supportsAnyFocus = focusModes.length > 0;

        // Detach old tap-focus handler — it captures the previous track.
        if (this._video !== null) {
            this._video.off('click.tapfocus');
        }

        if (this._supportsAnyFocus) {
            this._focusRow.css('display', '');
            this._autoFocusEnabled = this._supportsContinuousFocus;
            this._autoFocusSwitch.setEnable(this._autoFocusEnabled);

            if (this._supportsContinuousFocus) {
                void this._applyFocusMode('continuous');
            }
        } else {
            this._focusRow.hide();
        }

        if (this._video !== null) {
            if (this._supportsTapFocus) {
                this._tapFocusHint.show();
                this._video.css('cursor', 'crosshair');
                this._video.on('click.tapfocus', (e): void => {
                    this._handleTapFocus(e);
                });
            } else {
                this._tapFocusHint.hide();
                this._video.css('cursor', '');
            }
        }
    }

    /**
     * Apply a zoom value (clamped) via the active mode and update the UI.
     * @param {number} value
     * @protected
     */
    protected _applyZoom(value: number): void {
        const clamped = Math.min(this._zoomMax, Math.max(this._zoomMin, value));
        this._zoomCurrent = clamped;
        this._zoomSlider.val(clamped);
        this._updateZoomLabel();

        if (this._zoomMode === 'hardware') {
            void this._applyHardwareZoom(clamped);
        } else {
            this._applyDigitalZoom(clamped);
        }
    }

    /**
     * Step the zoom by `direction` × button step (used by the ± buttons).
     * @param {number} direction
     * @protected
     */
    protected _stepZoom(direction: number): void {
        const stepSize = this._zoomStep * CameraCaptureWidget.ZOOM_BUTTON_STEP_FACTOR;
        this._applyZoom(this._zoomCurrent + direction * stepSize);
    }

    /**
     * Apply hardware zoom via `applyConstraints`; failure downgrades to digital.
     * @param {number} value
     * @protected
     */
    protected async _applyHardwareZoom(value: number): Promise<void> {
        if (this._stream === null) {
            return;
        }

        const track = this._stream.getVideoTracks()[0];

        if (!track) {
            return;
        }

        const constraint: ExtendedMediaTrackConstraintSet = {zoom: value};

        try {
            await track.applyConstraints({advanced: [constraint as MediaTrackConstraintSet]});
        } catch (e) {
            console.warn('Hardware zoom apply failed, downgrading to digital:', e);
            this._zoomMode = 'digital';
            this._applyDigitalZoom(value);
        }
    }

    /**
     * Apply digital zoom via CSS transform on the `<video>`.
     * @param {number} value
     * @protected
     */
    protected _applyDigitalZoom(value: number): void {
        if (this._video === null) {
            return;
        }

        if (value <= 1) {
            this._video.css('transform', '');
        } else {
            this._video.css('transform', `scale(${value})`);
        }
    }

    /**
     * Reset video element transform (used on stream restart).
     * @protected
     */
    protected _resetVideoTransform(): void {
        if (this._video !== null) {
            this._video.css('transform', '');
        }
    }

    /**
     * Refresh the "2.0×" label next to the slider.
     * @protected
     */
    protected _updateZoomLabel(): void {
        this._zoomValueLabel.html(`${this._zoomCurrent.toFixed(1)}&times;`);
    }

    /**
     * Apply a focus mode via `applyConstraints` (best-effort).
     * @param {'continuous'|'manual'|'single-shot'} mode
     * @protected
     */
    protected async _applyFocusMode(mode: 'continuous'|'manual'|'single-shot'): Promise<void> {
        if (this._stream === null) {
            return;
        }

        const track = this._stream.getVideoTracks()[0];

        if (!track) {
            return;
        }

        const constraint: ExtendedMediaTrackConstraintSet = {focusMode: mode};

        try {
            await track.applyConstraints({advanced: [constraint as MediaTrackConstraintSet]});
        } catch (e) {
            console.warn(`Focus mode '${mode}' apply failed:`, e);
        }
    }

    /**
     * Tap-to-focus handler. Computes the normalized point-of-interest in
     * video-source coordinates (compensating for digital zoom) and submits a
     * single-shot focus request.
     * @param {JQuery.ClickEvent} e
     * @protected
     */
    protected _handleTapFocus(e: JQuery.ClickEvent): void {
        if (this._video === null || this._stream === null) {
            return;
        }

        const videoEl = this._video[0];
        const rect = videoEl.getBoundingClientRect();
        const localX = (e.clientX - rect.left) / rect.width;
        const localY = (e.clientY - rect.top) / rect.height;

        let videoX = localX;
        let videoY = localY;

        if (this._zoomMode === 'digital' && this._zoomCurrent > 1) {
            videoX = 0.5 + (localX - 0.5) / this._zoomCurrent;
            videoY = 0.5 + (localY - 0.5) / this._zoomCurrent;
        }

        videoX = Math.min(1, Math.max(0, videoX));
        videoY = Math.min(1, Math.max(0, videoY));

        void this._applyTapFocus(videoX, videoY);
        this._showFocusRing(e.clientX - rect.left, e.clientY - rect.top);

        // Tap-to-focus implies manual control — flip the auto switch off.
        if (this._autoFocusEnabled) {
            this._autoFocusEnabled = false;
            this._autoFocusSwitch.setEnable(false);
        }
    }

    /**
     * Submit a points-of-interest + single-shot focus constraint.
     * @param {number} x
     * @param {number} y
     * @protected
     */
    protected async _applyTapFocus(x: number, y: number): Promise<void> {
        if (this._stream === null) {
            return;
        }

        const track = this._stream.getVideoTracks()[0];

        if (!track) {
            return;
        }

        const constraint: ExtendedMediaTrackConstraintSet = {
            pointsOfInterest: [{x, y}],
            focusMode: 'single-shot'
        };

        try {
            await track.applyConstraints({advanced: [constraint as MediaTrackConstraintSet]});
        } catch (e) {
            console.warn('Tap-to-focus apply failed:', e);
        }
    }

    /**
     * Briefly show a focus ring at the given frame coordinates.
     * @param {number} x
     * @param {number} y
     * @protected
     */
    protected _showFocusRing(x: number, y: number): void {
        const ring = jQuery('<div/>').appendTo(this._videoFrame);
        ring.css({
            'position': 'absolute',
            'left': `${x - 24}px`,
            'top': `${y - 24}px`,
            'width': '48px',
            'height': '48px',
            'border': '2px solid #ffeb3b',
            'border-radius': '50%',
            'box-shadow': '0 0 6px rgba(0,0,0,0.4)',
            'pointer-events': 'none',
            'opacity': '1',
            'transition': 'opacity 600ms ease-out, transform 200ms ease-out',
            'transform': 'scale(1.3)'
        });

        setTimeout((): void => {
            ring.css('transform', 'scale(1)');
        }, 16);

        setTimeout((): void => {
            ring.css('opacity', '0');
        }, 200);

        setTimeout((): void => {
            ring.remove();
        }, 800);
    }

    /**
     * Grab a frame, encode as JPEG, hand it to the on-capture callback. Digital
     * zoom crops the canvas to the centered 1/zoom region.
     * @protected
     */
    protected async _capture(): Promise<void> {
        if (this._video === null || this._stream === null) {
            return;
        }

        const videoEl = this._video[0];
        const w = videoEl.videoWidth;
        const h = videoEl.videoHeight;

        if (w === 0 || h === 0) {
            return;
        }

        let sx = 0;
        let sy = 0;
        let sw = w;
        let sh = h;

        if (this._zoomMode === 'digital' && this._zoomCurrent > 1) {
            sw = Math.round(w / this._zoomCurrent);
            sh = Math.round(h / this._zoomCurrent);
            sx = Math.round((w - sw) / 2);
            sy = Math.round((h - sh) / 2);
        }

        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;

        const ctx = canvas.getContext('2d');

        if (ctx === null) {
            return;
        }

        ctx.drawImage(videoEl, sx, sy, sw, sh, 0, 0, sw, sh);

        const blob = await new Promise<Blob|null>((resolve): void => {
            canvas.toBlob(
                (b): void => resolve(b),
                'image/jpeg',
                this._jpegQuality
            );
        });

        if (blob === null) {
            return;
        }

        const filename = `camera-${Date.now()}.jpg`;
        const file = new File([blob], filename, {type: 'image/jpeg'});

        if (this._onCapture !== null) {
            await this._onCapture(file);
        }
    }

    /**
     * Toggle the capture button's enabled state.
     * @param {boolean} enabled
     * @protected
     */
    protected _setCaptureButtonEnabled(enabled: boolean): void {
        const el = this._captureButton.getElement();

        if (enabled) {
            el.removeAttr('disabled');
        } else {
            el.attr('disabled', 'disabled');
        }
    }

    /**
     * Show a status/error line under the video frame.
     * @param {string} message
     * @protected
     */
    protected _setStatus(message: string): void {
        this._statusMessage.text(message);
    }

    /**
     * Clear the status line.
     * @protected
     */
    protected _clearStatus(): void {
        this._statusMessage.text('');
    }

}
