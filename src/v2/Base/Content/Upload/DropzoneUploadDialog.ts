import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog.js';
import {DropzoneUpload, DropzoneUploadOnFinishFn, DropzoneUploadOptions} from './DropzoneUpload.js';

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
export class DropzoneUploadDialog<TResp> extends ModalDialog {

    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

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
    protected _onFinishExt: DropzoneUploadOnFinishFn<TResp>|null = null;

    /**
     * Constructor
     * @param {DropzoneUploadDialogOptions<TResp>} opt
     */
    public constructor(opt: DropzoneUploadDialogOptions<TResp>) {
        const options: DropzoneUploadDialogOptions<TResp> = opt;

        options.modalType = options.modalType ?? ModalDialogType.large;
        options.id = options.id ?? `dropzoneUploadDialog${++DropzoneUploadDialog._counter}`;

        super(options);

        this.setTitle(options.title ?? 'Upload files');

        if (options.onFinish !== undefined) {
            this._onFinishExt = options.onFinish;
        }

        this._upload = new DropzoneUpload<TResp>(options.upload);
        this._upload.appendTo(this._body);

        this._upload.setOnFinish(async(files): Promise<void> => {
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
    public setOnFinish(fn: DropzoneUploadOnFinishFn<TResp>|null): void {
        this._onFinishExt = fn;
    }

    /**
     * The wrapped upload widget (for adding form/header data, etc.).
     * @returns {DropzoneUpload<TResp>}
     */
    public getUpload(): DropzoneUpload<TResp> {
        return this._upload;
    }

    /**
     * Tear down the dialog and the underlying Dropzone.
     */
    public override destroy(): void {
        this._upload.destroy();
        super.destroy();
    }

}
