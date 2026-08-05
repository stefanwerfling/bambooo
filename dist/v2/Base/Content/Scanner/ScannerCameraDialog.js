"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScannerCameraDialog = void 0;
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const ScannerCameraWidget_js_1 = require("./ScannerCameraWidget.js");
/**
 * ScannerCameraDialog — a modal wrapping a {@link ScannerCameraWidget}. Starts
 * the camera on show, releases it on every close path (X / footer / backdrop /
 * ESC / destroy). Generalized from kavula's ScannerCameraDialog (dropped the
 * domain `splitQuestionMark`/`matchesArticleCode` in favour of an optional
 * `transformCode`).
 */
class ScannerCameraDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * wrapped scanner widget
     * @protected
     * @member {ScannerCameraWidget}
     */
    _camera;
    /**
     * payload transform
     * @protected
     * @member {ScannerCameraTransformFn|null}
     */
    _transformCode = null;
    /**
     * Constructor
     * @param {ScannerCameraDialogOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `scannerCameraDialog${++ScannerCameraDialog._counter}`;
        super(options);
        if (options.transformCode !== undefined) {
            this._transformCode = options.transformCode;
        }
        this.setTitle(options.title ?? 'Scan code');
        this._header_title.prepend(jQuery('<i class="fas fa-barcode me-2"/>'));
        const bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        this._camera = new ScannerCameraWidget_js_1.ScannerCameraWidget(options.scanner);
        this._camera.appendTo(bodyCard);
        this.addButtonClose(options.closeLabel ?? 'Close');
        // Release the camera on EVERY close path — backdrop/ESC dismiss only
        // fire hidden.bs.modal, not the overridden hide(). stop() is idempotent.
        this._element.on('hidden.bs.modal', () => this._camera.stop());
        if (options.onCodeEvent !== undefined) {
            this.setOnCodeEvent(options.onCodeEvent);
        }
    }
    /**
     * Set the code handler (applies `transformCode` if configured).
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    setOnCodeEvent(event) {
        if (event === null) {
            this._camera.setOnCodeEvent(null);
            return;
        }
        this._camera.setOnCodeEvent((code, format) => {
            const actualCode = this._transformCode !== null ? this._transformCode(code) : code;
            event(actualCode, format);
        });
    }
    /**
     * The wrapped scanner widget.
     * @returns {ScannerCameraWidget}
     */
    getCamera() {
        return this._camera;
    }
    /**
     * Write a line to the scanner's diagnostic log panel.
     * @param {string} message
     */
    log(message) {
        this._camera.log(message);
    }
    /**
     * Show the dialog and start the camera.
     */
    show() {
        super.show();
        this._camera.start();
    }
    /**
     * Hide the dialog and stop the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden) {
        super.hide(onHidden);
        this._camera.stop();
    }
    /**
     * Tear down the dialog and stop the camera.
     */
    destroy() {
        this._camera.stop();
        super.destroy();
    }
}
exports.ScannerCameraDialog = ScannerCameraDialog;
