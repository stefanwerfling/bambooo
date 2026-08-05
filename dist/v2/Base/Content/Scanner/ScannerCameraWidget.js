"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScannerCameraWidget = void 0;
const ponyfill_1 = require("barcode-detector/ponyfill");
const Widget_js_1 = require("../../Widget.js");
const FormGroup_js_1 = require("../Form/FormGroup.js");
const Select_js_1 = require("../Form/Select.js");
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
class ScannerCameraWidget extends Widget_js_1.Widget {
    /**
     * default detected symbologies
     */
    static DEFAULT_FORMATS = ['qr_code', 'data_matrix', 'code_128', 'code_39', 'ean_13'];
    /**
     * camera select
     * @protected
     * @member {Select}
     */
    _selectCameras;
    /**
     * video container
     * @protected
     * @member {JQuery}
     */
    _videoFrame;
    /**
     * video element
     * @protected
     * @member {JQuery|null}
     */
    _video = null;
    /**
     * selected camera id
     * @protected
     * @member {string}
     */
    _selectedCameraId = '';
    /**
     * decode engine
     * @protected
     * @member {BarcodeDetectorLike|null}
     */
    _detector = null;
    /**
     * native detector in use
     * @protected
     * @member {boolean}
     */
    _usingNative = false;
    /**
     * detect-loop timer
     * @protected
     * @member {number|null}
     */
    _scanTimer = null;
    /**
     * re-entrancy guard for detect()
     * @protected
     * @member {boolean}
     */
    _detectBusy = false;
    /**
     * live stream
     * @protected
     * @member {MediaStream|null}
     */
    _stream = null;
    /**
     * diagnostic log panel
     * @protected
     * @member {JQuery|null}
     */
    _logPanel = null;
    /**
     * last emitted payload (de-dupe)
     * @protected
     * @member {string|null}
     */
    _lastLoggedPayload = null;
    /**
     * code handler
     * @protected
     * @member {ScannerCameraWidgetOnCodeEvent|null}
     */
    _onCodeEvent = null;
    /**
     * whether scanning is allowed right now
     * @protected
     * @member {boolean}
     */
    _active = false;
    /**
     * error hint element
     * @protected
     * @member {JQuery|null}
     */
    _errorHint = null;
    /**
     * wanted formats
     * @protected
     * @member {BarcodeFormat[]}
     */
    _formats;
    /**
     * detect-loop interval (ms)
     * @protected
     * @member {number}
     */
    _scanIntervalMs;
    /**
     * ideal video width
     * @protected
     * @member {number}
     */
    _videoWidthIdeal;
    /**
     * ideal video height
     * @protected
     * @member {number}
     */
    _videoHeightIdeal;
    /**
     * Point the WASM fallback at a self-hosted binary (no CDN). Call once,
     * before constructing a scanner that may use the fallback.
     * @param {string} url
     */
    static setWasmAssetUrl(url) {
        (0, ponyfill_1.setZXingModuleOverrides)({
            locateFile: (path, prefix) => path.endsWith('.wasm') ? url : `${prefix}${path}`
        });
    }
    /**
     * Constructor
     * @param {ScannerCameraWidgetOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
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
        const groupCamera = new FormGroup_js_1.FormGroup({ label: options.cameraLabel ?? 'Camera' });
        groupCamera.appendTo(this._element);
        this._selectCameras = new Select_js_1.Select({});
        this._selectCameras.appendTo(groupCamera);
        this._selectCameras.setChangeFn((cameraId) => {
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
    _init() {
        const nativeCtor = globalThis.BarcodeDetector;
        const detectorCtor = typeof nativeCtor === 'function'
            ? nativeCtor
            : ponyfill_1.BarcodeDetector;
        this._usingNative = typeof nativeCtor === 'function';
        detectorCtor.getSupportedFormats().then((supported) => {
            const formats = this._formats.filter((format) => supported.includes(format));
            this._detector = new detectorCtor({ formats: formats.length > 0 ? formats : undefined });
            this.log(`Decoder ready: ${this._usingNative ? 'native (BarcodeDetector)' : 'WASM (ZXing-C++)'}.`);
        }).catch((err) => {
            this._detector = new detectorCtor();
            this.log(`Decoder ready (format probe failed): ${ScannerCameraWidget._errText(err)}`);
        });
        navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { ideal: 'environment' },
                width: { ideal: this._videoWidthIdeal },
                height: { ideal: this._videoHeightIdeal }
            }
        }).then((stream) => {
            const [videoTrack] = stream.getVideoTracks();
            const rearDeviceId = videoTrack?.getSettings().deviceId ?? '';
            stream.getTracks().forEach((track) => track.stop());
            return navigator.mediaDevices.enumerateDevices().then((devices) => {
                const videoInputDevices = devices.filter((device) => device.kind === 'videoinput');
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
        }).catch((err) => {
            console.error(err);
            this.log(`Camera init failed: ${ScannerCameraWidget._errText(err)}`);
        });
    }
    /**
     * (Re)start the camera stream for a device.
     * @param {string} cameraId
     * @protected
     */
    _startCamera(cameraId) {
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
        const videoElement = this._video[0];
        videoElement.muted = true;
        videoElement.addEventListener('loadedmetadata', () => {
            this.log(`Camera active: ${videoElement.videoWidth}×${videoElement.videoHeight}px.`);
        }, { once: true });
        this._lastLoggedPayload = null;
        this.log('Camera starting, looking for a code…');
        const videoConstraints = cameraId
            ? {
                deviceId: { exact: cameraId },
                width: { ideal: this._videoWidthIdeal },
                height: { ideal: this._videoHeightIdeal }
            }
            : {
                facingMode: { ideal: 'environment' },
                width: { ideal: this._videoWidthIdeal },
                height: { ideal: this._videoHeightIdeal }
            };
        navigator.mediaDevices.getUserMedia({ video: videoConstraints }).then((stream) => {
            if (!this._active) {
                stream.getTracks().forEach((track) => track.stop());
                return;
            }
            this._stream = stream;
            videoElement.srcObject = stream;
            return videoElement.play().then(() => {
                this._startDetectLoop(videoElement);
            });
        }).catch((err) => {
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
    _startDetectLoop(videoElement) {
        if (this._scanTimer !== null) {
            window.clearInterval(this._scanTimer);
            this._scanTimer = null;
        }
        this._scanTimer = window.setInterval(() => {
            if (!this._active || this._detector === null || this._detectBusy) {
                return;
            }
            if (videoElement.readyState < 2 || videoElement.videoWidth === 0) {
                return;
            }
            this._detectBusy = true;
            this._detector.detect(videoElement).then((barcodes) => {
                if (barcodes.length > 0) {
                    this._handleDetection(barcodes[0]);
                }
            }).catch((err) => {
                console.error(err);
            }).finally(() => {
                this._detectBusy = false;
            });
        }, this._scanIntervalMs);
    }
    /**
     * Handle a detected barcode (de-dupe, log, forward).
     * @param {DetectedBarcode} barcode
     * @protected
     */
    _handleDetection(barcode) {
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
    log(message) {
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
    static _errText(err) {
        if (err instanceof Error) {
            return err.name ? `${err.name}: ${err.message}` : err.message;
        }
        return `${err}`;
    }
    /**
     * Set the code handler.
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    setOnCodeEvent(event) {
        this._onCodeEvent = event;
    }
    /**
     * Start scanning.
     */
    start() {
        this._active = true;
        this._startCamera(this._selectedCameraId);
    }
    /**
     * Stop scanning (idempotent).
     */
    stop() {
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
    _stopStream() {
        if (this._scanTimer !== null) {
            window.clearInterval(this._scanTimer);
            this._scanTimer = null;
        }
        this._detectBusy = false;
        if (this._stream !== null) {
            this._stream.getTracks().forEach((track) => track.stop());
            this._stream = null;
        }
        if (this._video !== null) {
            const videoElement = this._video[0];
            const srcObject = videoElement.srcObject;
            if (srcObject instanceof MediaStream) {
                srcObject.getTracks().forEach((track) => track.stop());
            }
            videoElement.srcObject = null;
        }
    }
    /**
     * Show the error hint.
     * @protected
     */
    _showError() {
        this._errorHint?.show();
    }
    /**
     * Hide the error hint.
     * @protected
     */
    _hideError() {
        this._errorHint?.hide();
    }
}
exports.ScannerCameraWidget = ScannerCameraWidget;
