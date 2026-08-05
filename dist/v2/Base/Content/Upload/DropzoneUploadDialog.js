"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DropzoneUploadDialog = void 0;
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const DropzoneUpload_js_1 = require("./DropzoneUpload.js");
/**
 * DropzoneUploadDialog — a modal wrapping a {@link DropzoneUpload} that
 * auto-closes once at least one file has uploaded successfully. Generalized from
 * kavula's FileUploadDialog (dropped the domain file-link/entry coupling — set
 * headers via the upload's `addHeaderData`).
 * @template TResp
 */
class DropzoneUploadDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * wrapped upload widget
     * @protected
     * @member {DropzoneUpload<TResp>}
     */
    _upload;
    /**
     * external finish handler
     * @protected
     * @member {DropzoneUploadOnFinishFn<TResp>|null}
     */
    _onFinishExt = null;
    /**
     * Constructor
     * @param {DropzoneUploadDialogOptions<TResp>} opt
     */
    constructor(opt) {
        const options = opt;
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `dropzoneUploadDialog${++DropzoneUploadDialog._counter}`;
        super(options);
        this.setTitle(options.title ?? 'Upload files');
        if (options.onFinish !== undefined) {
            this._onFinishExt = options.onFinish;
        }
        this._upload = new DropzoneUpload_js_1.DropzoneUpload(options.upload);
        this._upload.appendTo(this._body);
        this._upload.setOnFinish(async (files) => {
            if (this._onFinishExt !== null) {
                await this._onFinishExt(files);
            }
            if (files.length > 0) {
                this.hide();
            }
        });
        this.addButtonClose(options.closeLabel ?? 'Close');
    }
    /**
     * Register a finish callback (fires before the auto-hide on success).
     * @param {DropzoneUploadOnFinishFn<TResp>|null} fn
     */
    setOnFinish(fn) {
        this._onFinishExt = fn;
    }
    /**
     * The wrapped upload widget (for adding form/header data, etc.).
     * @returns {DropzoneUpload<TResp>}
     */
    getUpload() {
        return this._upload;
    }
    /**
     * Tear down the dialog and the underlying Dropzone.
     */
    destroy() {
        this._upload.destroy();
        super.destroy();
    }
}
exports.DropzoneUploadDialog = DropzoneUploadDialog;
