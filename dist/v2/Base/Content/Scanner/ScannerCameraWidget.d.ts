import { type BarcodeFormat, type DetectedBarcode } from 'barcode-detector/ponyfill';
import { Widget, WidgetOptions } from '../../Widget.js';
import { Select } from '../Form/Select.js';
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
export declare class ScannerCameraWidget extends Widget {
    /**
     * default detected symbologies
     */
    static DEFAULT_FORMATS: BarcodeFormat[];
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
    protected _video: JQuery | null;
    /**
     * selected camera id
     * @protected
     * @member {string}
     */
    protected _selectedCameraId: string;
    /**
     * decode engine
     * @protected
     * @member {BarcodeDetectorLike|null}
     */
    protected _detector: BarcodeDetectorLike | null;
    /**
     * native detector in use
     * @protected
     * @member {boolean}
     */
    protected _usingNative: boolean;
    /**
     * detect-loop timer
     * @protected
     * @member {number|null}
     */
    protected _scanTimer: number | null;
    /**
     * re-entrancy guard for detect()
     * @protected
     * @member {boolean}
     */
    protected _detectBusy: boolean;
    /**
     * live stream
     * @protected
     * @member {MediaStream|null}
     */
    protected _stream: MediaStream | null;
    /**
     * diagnostic log panel
     * @protected
     * @member {JQuery|null}
     */
    protected _logPanel: JQuery | null;
    /**
     * last emitted payload (de-dupe)
     * @protected
     * @member {string|null}
     */
    protected _lastLoggedPayload: string | null;
    /**
     * code handler
     * @protected
     * @member {ScannerCameraWidgetOnCodeEvent|null}
     */
    protected _onCodeEvent: ScannerCameraWidgetOnCodeEvent | null;
    /**
     * whether scanning is allowed right now
     * @protected
     * @member {boolean}
     */
    protected _active: boolean;
    /**
     * error hint element
     * @protected
     * @member {JQuery|null}
     */
    protected _errorHint: JQuery | null;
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
    static setWasmAssetUrl(url: string): void;
    /**
     * Constructor
     * @param {ScannerCameraWidgetOptions} opt
     */
    constructor(opt?: ScannerCameraWidgetOptions);
    /**
     * Pick the decode engine + enumerate cameras (prefer the rear camera).
     * @protected
     */
    protected _init(): void;
    /**
     * (Re)start the camera stream for a device.
     * @param {string} cameraId
     * @protected
     */
    protected _startCamera(cameraId: string): void;
    /**
     * Drive the detector over the live video on a fixed interval.
     * @param {HTMLVideoElement} videoElement
     * @protected
     */
    protected _startDetectLoop(videoElement: HTMLVideoElement): void;
    /**
     * Handle a detected barcode (de-dupe, log, forward).
     * @param {DetectedBarcode} barcode
     * @protected
     */
    protected _handleDetection(barcode: DetectedBarcode): void;
    /**
     * Append a line to the diagnostic log panel (no-op unless `showLog`).
     * @param {string} message
     */
    log(message: string): void;
    /**
     * Short message for a caught error.
     * @param {unknown} err
     * @protected
     * @returns {string}
     */
    protected static _errText(err: unknown): string;
    /**
     * Set the code handler.
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    setOnCodeEvent(event: ScannerCameraWidgetOnCodeEvent | null): void;
    /**
     * Start scanning.
     */
    start(): void;
    /**
     * Stop scanning (idempotent).
     */
    stop(): void;
    /**
     * Release the stream + stop the detect loop.
     * @protected
     */
    protected _stopStream(): void;
    /**
     * Show the error hint.
     * @protected
     */
    protected _showError(): void;
    /**
     * Hide the error hint.
     * @protected
     */
    protected _hideError(): void;
}
export {};
