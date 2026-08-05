import {BarcodeDetector as WasmBarcodeDetector, setZXingModuleOverrides, type BarcodeFormat, type DetectedBarcode} from 'barcode-detector/ponyfill';
import {Widget, WidgetOptions} from '../../Widget.js';
import {FormGroup} from '../Form/FormGroup.js';
import {Select} from '../Form/Select.js';

/**
 * Fired for each newly detected code. `format` is the symbology name (e.g.
 * `qr_code`, `code_128`).
 */
export type ScannerCameraWidgetOnCodeEvent = (code: string, format: string) => void;

/**
 * Minimal structural type shared by the native `BarcodeDetector` and the
 * ponyfill's WASM class.
 */
type BarcodeDetectorLike = {
    detect(source: HTMLVideoElement): Promise<DetectedBarcode[]>;
};

/**
 * Constructor shape shared by the native detector and the WASM ponyfill.
 */
type BarcodeDetectorCtor = {
    new(options?: {formats?: BarcodeFormat[]}): BarcodeDetectorLike;
    getSupportedFormats(): Promise<readonly BarcodeFormat[]>;
};

/**
 * ScannerCameraWidget options
 */
export type ScannerCameraWidgetOptions = WidgetOptions & {

    /**
     * Code-detected handler.
     * @member {ScannerCameraWidgetOnCodeEvent}
     */
    onCodeEvent?: ScannerCameraWidgetOnCodeEvent;

    /**
     * Symbologies to detect. Default: qr_code, data_matrix, code_128, code_39,
     * ean_13.
     * @member {BarcodeFormat[]}
     */
    formats?: BarcodeFormat[];

    /**
     * Self-hosted zxing WASM binary URL (used only by the WASM fallback — no
     * CDN). Can also be set once globally via {@link setWasmAssetUrl}.
     * @member {string}
     */
    wasmAssetUrl?: string;

    /**
     * Detect-loop interval (ms). Default: 120.
     * @member {number}
     */
    scanIntervalMs?: number;

    /**
     * Ideal video width. Default: 1280.
     * @member {number}
     */
    videoWidthIdeal?: number;

    /**
     * Ideal video height. Default: 720.
     * @member {number}
     */
    videoHeightIdeal?: number;

    /**
     * Show the diagnostic log panel. Default: false.
     * @member {boolean}
     */
    showLog?: boolean;

    /**
     * Camera-select label. Default: 'Camera'.
     * @member {string}
     */
    cameraLabel?: string;

    /**
     * Hint text. Default: 'Hold the code steady in front of the camera.'.
     * @member {string}
     */
    hintText?: string;

    /**
     * Error text. Default: 'Camera unavailable or already in use. Close the
     * dialog and try again.'.
     * @member {string}
     */
    errorText?: string;

    /**
     * Log-panel title. Default: 'Scanner log'.
     * @member {string}
     */
    logTitle?: string;
};

/**
 * ScannerCameraWidget — a barcode/QR scanner.
 *
 * Prefers the browser's native `BarcodeDetector` (Android/Chrome, desktop
 * Chrome/Edge); where it is missing (iOS Safari, Firefox) it falls back to the
 * `barcode-detector` ponyfill (ZXing-C++ → WebAssembly). Both expose the same
 * interface, so the detect loop is engine-agnostic. The camera stream is managed
 * via `getUserMedia`; `stop()` releases every track. Domain-free (labels are
 * options; the WASM URL is self-hosted). Generalized from kavula's
 * ScannerCameraWidget. Requires `barcode-detector` (+ `zxing-wasm`) peer deps.
 */
export class ScannerCameraWidget extends Widget {

    /**
     * default detected symbologies
     */
    public static DEFAULT_FORMATS: BarcodeFormat[] = ['qr_code', 'data_matrix', 'code_128', 'code_39', 'ean_13'];

    /**
     * camera select
     * @protected
     * @member {Select}
     */
    protected _selectCameras: Select;

    /**
     * video container
     * @protected
     * @member {JQuery}
     */
    protected _videoFrame: JQuery;

    /**
     * video element
     * @protected
     * @member {JQuery|null}
     */
    protected _video: JQuery|null = null;

    /**
     * selected camera id
     * @protected
     * @member {string}
     */
    protected _selectedCameraId: string = '';

    /**
     * decode engine
     * @protected
     * @member {BarcodeDetectorLike|null}
     */
    protected _detector: BarcodeDetectorLike|null = null;

    /**
     * native detector in use
     * @protected
     * @member {boolean}
     */
    protected _usingNative: boolean = false;

    /**
     * detect-loop timer
     * @protected
     * @member {number|null}
     */
    protected _scanTimer: number|null = null;

    /**
     * re-entrancy guard for detect()
     * @protected
     * @member {boolean}
     */
    protected _detectBusy: boolean = false;

    /**
     * live stream
     * @protected
     * @member {MediaStream|null}
     */
    protected _stream: MediaStream|null = null;

    /**
     * diagnostic log panel
     * @protected
     * @member {JQuery|null}
     */
    protected _logPanel: JQuery|null = null;

    /**
     * last emitted payload (de-dupe)
     * @protected
     * @member {string|null}
     */
    protected _lastLoggedPayload: string|null = null;

    /**
     * code handler
     * @protected
     * @member {ScannerCameraWidgetOnCodeEvent|null}
     */
    protected _onCodeEvent: ScannerCameraWidgetOnCodeEvent|null = null;

    /**
     * whether scanning is allowed right now
     * @protected
     * @member {boolean}
     */
    protected _active: boolean = false;

    /**
     * error hint element
     * @protected
     * @member {JQuery|null}
     */
    protected _errorHint: JQuery|null = null;

    /**
     * wanted formats
     * @protected
     * @member {BarcodeFormat[]}
     */
    protected _formats: BarcodeFormat[];

    /**
     * detect-loop interval (ms)
     * @protected
     * @member {number}
     */
    protected _scanIntervalMs: number;

    /**
     * ideal video width
     * @protected
     * @member {number}
     */
    protected _videoWidthIdeal: number;

    /**
     * ideal video height
     * @protected
     * @member {number}
     */
    protected _videoHeightIdeal: number;

    /**
     * Point the WASM fallback at a self-hosted binary (no CDN). Call once,
     * before constructing a scanner that may use the fallback.
     * @param {string} url
     */
    public static setWasmAssetUrl(url: string): void {
        setZXingModuleOverrides({
            locateFile: (path: string, prefix: string): string => path.endsWith('.wasm') ? url : `${prefix}${path}`
        });
    }

    /**
     * Constructor
     * @param {ScannerCameraWidgetOptions} opt
     */
    public constructor(opt?: ScannerCameraWidgetOptions) {
        let options: ScannerCameraWidgetOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._formats = options.formats ?? ScannerCameraWidget.DEFAULT_FORMATS;
        this._scanIntervalMs = options.scanIntervalMs ?? 120;
        this._videoWidthIdeal = options.videoWidthIdeal ?? 1280;
        this._videoHeightIdeal = options.videoHeightIdeal ?? 720;

        if (options.onCodeEvent !== undefined) {
            this._onCodeEvent = options.onCodeEvent;
        }

        if (options.wasmAssetUrl !== undefined) {
            ScannerCameraWidget.setWasmAssetUrl(options.wasmAssetUrl);
        }

        const groupCamera = new FormGroup({label: options.cameraLabel ?? 'Camera'});
        groupCamera.appendTo(this._element);

        this._selectCameras = new Select({});
        this._selectCameras.appendTo(groupCamera);
        this._selectCameras.setChangeFn((cameraId): void => {
            this._selectedCameraId = cameraId;

            if (this._active) {
                this._startCamera(this._selectedCameraId);
            }
        });

        this._videoFrame = jQuery('<div class="text-center"/>').appendTo(this._element);
        this._videoFrame.css({
            'margin': '0.75rem auto',
            'max-width': '480px'
        });

        const hint = jQuery('<p class="text-center text-muted small mt-2 mb-0"/>');
        hint.append(jQuery('<i class="fas fa-info-circle me-1"/>'));
        hint.append(document.createTextNode(options.hintText ?? 'Hold the code steady in front of the camera.'));
        hint.appendTo(this._element);

        this._errorHint = jQuery('<p class="text-center text-danger small mt-2 mb-0"/>');
        this._errorHint.append(jQuery('<i class="fas fa-exclamation-triangle me-1"/>'));
        this._errorHint.append(document.createTextNode(options.errorText ?? 'Camera unavailable or already in use. Close the dialog and try again.'));
        this._errorHint.hide().appendTo(this._element);

        if (options.showLog) {
            const logWrap = jQuery('<div class="mt-3"/>').appendTo(this._element);
            jQuery('<div class="small text-muted mb-1"/>')
                .append(jQuery('<i class="fas fa-terminal me-1"/>'))
                .append(document.createTextNode(options.logTitle ?? 'Scanner log'))
                .appendTo(logWrap);

            this._logPanel = jQuery('<div/>').appendTo(logWrap);
            this._logPanel.css({
                'height': '120px',
                'overflow-y': 'auto',
                'background': '#1e1e1e',
                'color': '#d4d4d4',
                'font-family': 'monospace',
                'font-size': '11px',
                'line-height': '1.4',
                'padding': '6px 8px',
                'border-radius': '6px',
                'white-space': 'pre-wrap',
                'word-break': 'break-all'
            });
        }

        this._init();
    }

    /**
     * Pick the decode engine + enumerate cameras (prefer the rear camera).
     * @protected
     */
    protected _init(): void {
        const nativeCtor = (globalThis as unknown as {BarcodeDetector?: BarcodeDetectorCtor}).BarcodeDetector;
        const detectorCtor: BarcodeDetectorCtor = typeof nativeCtor === 'function'
            ? nativeCtor
            : (WasmBarcodeDetector as unknown as BarcodeDetectorCtor);
        this._usingNative = typeof nativeCtor === 'function';

        detectorCtor.getSupportedFormats().then((supported): void => {
            const formats = this._formats.filter((format): boolean => supported.includes(format));
            this._detector = new detectorCtor({formats: formats.length > 0 ? formats : undefined});
            this.log(`Decoder ready: ${this._usingNative ? 'native (BarcodeDetector)' : 'WASM (ZXing-C++)'}.`);
        }).catch((err): void => {
            this._detector = new detectorCtor();
            this.log(`Decoder ready (format probe failed): ${ScannerCameraWidget._errText(err)}`);
        });

        navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: {ideal: 'environment'},
                width: {ideal: this._videoWidthIdeal},
                height: {ideal: this._videoHeightIdeal}
            }
        }).then((stream): Promise<void> => {
            const [videoTrack] = stream.getVideoTracks();
            const rearDeviceId = videoTrack?.getSettings().deviceId ?? '';
            stream.getTracks().forEach((track): void => track.stop());

            return navigator.mediaDevices.enumerateDevices().then((devices): void => {
                const videoInputDevices = devices.filter((device): boolean => device.kind === 'videoinput');

                if (videoInputDevices.length === 0) {
                    return;
                }

                this._selectedCameraId = rearDeviceId || videoInputDevices[0].deviceId;

                for (const videoInputDevice of videoInputDevices) {
                    this._selectCameras.addValue({
                        key: videoInputDevice.deviceId,
                        value: videoInputDevice.label || 'unknown'
                    });
                }

                this.log(`${videoInputDevices.length} camera(s) found.`);
                this._selectCameras.setSelectedValue(this._selectedCameraId);
            });
        }).catch((err): void => {
            console.error(err);
            this.log(`Camera init failed: ${ScannerCameraWidget._errText(err)}`);
        });
    }

    /**
     * (Re)start the camera stream for a device.
     * @param {string} cameraId
     * @protected
     */
    protected _startCamera(cameraId: string): void {
        this._hideError();
        this._stopStream();

        if (this._video !== null) {
            jQuery(this._video).remove();
        }

        this._video = jQuery('<video></video>').appendTo(this._videoFrame);
        this._video.attr('playsinline', 'true');
        this._video.attr('muted', 'true');
        this._video.css({
            'width': '100%',
            'max-width': '480px',
            'height': 'auto',
            'max-height': '60vh',
            'object-fit': 'contain',
            'border-radius': '8px',
            'background': '#000',
            'display': 'block',
            'margin': '0 auto',
            'box-shadow': '0 2px 10px rgba(0, 0, 0, 0.15)'
        });

        const videoElement = this._video[0] as HTMLVideoElement;
        videoElement.muted = true;

        videoElement.addEventListener('loadedmetadata', (): void => {
            this.log(`Camera active: ${videoElement.videoWidth}×${videoElement.videoHeight}px.`);
        }, {once: true});

        this._lastLoggedPayload = null;
        this.log('Camera starting, looking for a code…');

        const videoConstraints: MediaTrackConstraints = cameraId
            ? {
                deviceId: {exact: cameraId},
                width: {ideal: this._videoWidthIdeal},
                height: {ideal: this._videoHeightIdeal}
            }
            : {
                facingMode: {ideal: 'environment'},
                width: {ideal: this._videoWidthIdeal},
                height: {ideal: this._videoHeightIdeal}
            };

        navigator.mediaDevices.getUserMedia({video: videoConstraints}).then((stream): Promise<void>|void => {
            if (!this._active) {
                stream.getTracks().forEach((track): void => track.stop());
                return;
            }

            this._stream = stream;
            videoElement.srcObject = stream;

            return videoElement.play().then((): void => {
                this._startDetectLoop(videoElement);
            });
        }).catch((err): void => {
            console.error(err);

            if (this._active) {
                this._showError();
                this.log(`Camera error: ${ScannerCameraWidget._errText(err)}`);
            }
        });
    }

    /**
     * Drive the detector over the live video on a fixed interval.
     * @param {HTMLVideoElement} videoElement
     * @protected
     */
    protected _startDetectLoop(videoElement: HTMLVideoElement): void {
        if (this._scanTimer !== null) {
            window.clearInterval(this._scanTimer);
            this._scanTimer = null;
        }

        this._scanTimer = window.setInterval((): void => {
            if (!this._active || this._detector === null || this._detectBusy) {
                return;
            }

            if (videoElement.readyState < 2 || videoElement.videoWidth === 0) {
                return;
            }

            this._detectBusy = true;

            this._detector.detect(videoElement).then((barcodes): void => {
                if (barcodes.length > 0) {
                    this._handleDetection(barcodes[0]);
                }
            }).catch((err): void => {
                console.error(err);
            }).finally((): void => {
                this._detectBusy = false;
            });
        }, this._scanIntervalMs);
    }

    /**
     * Handle a detected barcode (de-dupe, log, forward).
     * @param {DetectedBarcode} barcode
     * @protected
     */
    protected _handleDetection(barcode: DetectedBarcode): void {
        const payload = barcode.rawValue;

        if (payload === this._lastLoggedPayload) {
            return;
        }

        this._lastLoggedPayload = payload;
        this.log(`Detected [${barcode.format}]: ${payload}`);

        if (this._onCodeEvent !== null) {
            this._onCodeEvent(payload, barcode.format);
        }
    }

    /**
     * Append a line to the diagnostic log panel (no-op unless `showLog`).
     * @param {string} message
     */
    public log(message: string): void {
        if (this._logPanel === null) {
            return;
        }

        const now = new Date();
        const ts = `${`${now.getHours()}`.padStart(2, '0')}:` +
            `${`${now.getMinutes()}`.padStart(2, '0')}:` +
            `${`${now.getSeconds()}`.padStart(2, '0')}`;

        jQuery('<div/>').text(`[${ts}] ${message}`).appendTo(this._logPanel);

        const lines = this._logPanel.children();

        if (lines.length > 40) {
            lines.slice(0, lines.length - 40).remove();
        }

        const panelEl = this._logPanel[0];
        panelEl.scrollTop = panelEl.scrollHeight;
    }

    /**
     * Short message for a caught error.
     * @param {unknown} err
     * @protected
     * @returns {string}
     */
    protected static _errText(err: unknown): string {
        if (err instanceof Error) {
            return err.name ? `${err.name}: ${err.message}` : err.message;
        }

        return `${err}`;
    }

    /**
     * Set the code handler.
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    public setOnCodeEvent(event: ScannerCameraWidgetOnCodeEvent|null): void {
        this._onCodeEvent = event;
    }

    /**
     * Start scanning.
     */
    public start(): void {
        this._active = true;
        this._startCamera(this._selectedCameraId);
    }

    /**
     * Stop scanning (idempotent).
     */
    public stop(): void {
        this._active = false;
        this._stopStream();

        if (this._video !== null) {
            jQuery(this._video).remove();
            this._video = null;
        }

        this._hideError();
    }

    /**
     * Release the stream + stop the detect loop.
     * @protected
     */
    protected _stopStream(): void {
        if (this._scanTimer !== null) {
            window.clearInterval(this._scanTimer);
            this._scanTimer = null;
        }

        this._detectBusy = false;

        if (this._stream !== null) {
            this._stream.getTracks().forEach((track): void => track.stop());
            this._stream = null;
        }

        if (this._video !== null) {
            const videoElement = this._video[0] as HTMLVideoElement;
            const srcObject = videoElement.srcObject;

            if (srcObject instanceof MediaStream) {
                srcObject.getTracks().forEach((track): void => track.stop());
            }

            videoElement.srcObject = null;
        }
    }

    /**
     * Show the error hint.
     * @protected
     */
    protected _showError(): void {
        this._errorHint?.show();
    }

    /**
     * Hide the error hint.
     * @protected
     */
    protected _hideError(): void {
        this._errorHint?.hide();
    }

}
