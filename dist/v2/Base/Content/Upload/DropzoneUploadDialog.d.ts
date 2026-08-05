import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog.js';
import { DropzoneUpload, DropzoneUploadOnFinishFn, DropzoneUploadOptions } from './DropzoneUpload.js';
/**
 * DropzoneUploadDialog options
 * @template TResp
 */
export type DropzoneUploadDialogOptions<TResp> = ModalDialogOptions & {
    /**
     * Options for the wrapped {@link DropzoneUpload} (must include `url`).
     * @member {DropzoneUploadOptions<TResp>}
     */
    upload: DropzoneUploadOptions<TResp>;
    /**
     * Fires after the queue completes; the dialog auto-hides on success once it
     * returns.
     * @member {DropzoneUploadOnFinishFn<TResp>}
     */
    onFinish?: DropzoneUploadOnFinishFn<TResp>;
    /**
     * Close button label. Default: 'Close'.
     * @member {string}
     */
    closeLabel?: string;
};
/**
 * DropzoneUploadDialog — a modal wrapping a {@link DropzoneUpload} that
 * auto-closes once at least one file has uploaded successfully. Generalized from
 * kavula's FileUploadDialog (dropped the domain file-link/entry coupling — set
 * headers via the upload's `addHeaderData`).
 * @template TResp
 */
export declare class DropzoneUploadDialog<TResp> extends ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
    /**
     * wrapped upload widget
     * @protected
     * @member {DropzoneUpload<TResp>}
     */
    protected _upload: DropzoneUpload<TResp>;
    /**
     * external finish handler
     * @protected
     * @member {DropzoneUploadOnFinishFn<TResp>|null}
     */
    protected _onFinishExt: DropzoneUploadOnFinishFn<TResp> | null;
    /**
     * Constructor
     * @param {DropzoneUploadDialogOptions<TResp>} opt
     */
    constructor(opt: DropzoneUploadDialogOptions<TResp>);
    /**
     * Register a finish callback (fires before the auto-hide on success).
     * @param {DropzoneUploadOnFinishFn<TResp>|null} fn
     */
    setOnFinish(fn: DropzoneUploadOnFinishFn<TResp> | null): void;
    /**
     * The wrapped upload widget (for adding form/header data, etc.).
     * @returns {DropzoneUpload<TResp>}
     */
    getUpload(): DropzoneUpload<TResp>;
    /**
     * Tear down the dialog and the underlying Dropzone.
     */
    destroy(): void;
}
