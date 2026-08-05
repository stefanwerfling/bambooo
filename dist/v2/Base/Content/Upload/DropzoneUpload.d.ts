import Dropzone, { DropzoneFile } from 'dropzone';
import { Card, CardOptions } from '../Card/Card.js';
/**
 * Called before each request is sent (add extra form fields here).
 */
export type DropzoneUploadOnSendingFn = (file: DropzoneFile, formData: FormData) => Promise<void> | void;
/**
 * Called once the upload queue drains, with the collected valid responses.
 * @template TResp
 */
export type DropzoneUploadOnFinishFn<TResp> = (files: TResp[]) => Promise<void> | void;
/**
 * Validates + narrows a raw upload response to `TResp`. Only responses that
 * pass are collected. Default: accept everything.
 * @template TResp
 */
export type DropzoneUploadValidateFn<TResp> = (response: unknown) => response is TResp;
/**
 * DropzoneUpload options
 * @template TResp
 */
export type DropzoneUploadOptions<TResp> = CardOptions & {
    /**
     * Upload endpoint URL. Required.
     * @member {string}
     */
    url: string;
    /**
     * Validate/narrow each response before collecting it.
     * @member {DropzoneUploadValidateFn<TResp>}
     */
    validateResponse?: DropzoneUploadValidateFn<TResp>;
    /**
     * Max number of files. Default: 1.
     * @member {number}
     */
    fileLimit?: number;
    /**
     * Max file size in MB. Default: 100.
     * @member {number}
     */
    maxFileSizeMB?: number;
    /**
     * Accepted files (Dropzone `acceptedFiles`, e.g. 'image/*,.pdf').
     * @member {string}
     */
    acceptedFiles?: string;
    /**
     * Start uploading automatically. Default: true.
     * @member {boolean}
     */
    autoUpload?: boolean;
    /**
     * Drop-area hint. Default: 'Drop files here or click to choose'.
     * @member {string}
     */
    dropHint?: string;
    /**
     * Limit line ({n} = file limit, {size} = MB). Default:
     * 'Max {n} file(s) · up to {size} MB'.
     * @member {string}
     */
    maxFilesText?: string;
    /**
     * On-sending handler.
     * @member {DropzoneUploadOnSendingFn}
     */
    onSending?: DropzoneUploadOnSendingFn;
    /**
     * On-finish handler.
     * @member {DropzoneUploadOnFinishFn<TResp>}
     */
    onFinish?: DropzoneUploadOnFinishFn<TResp>;
    /**
     * Extra Dropzone options merged over the defaults.
     * @member {Dropzone.DropzoneOptions}
     */
    dropzoneOptions?: Dropzone.DropzoneOptions;
};
/**
 * DropzoneUpload — a clickable drop zone (Dropzone) with per-file + total
 * progress and remove buttons, rendered inside a borderless {@link Card}.
 *
 * `dropzone` is an optional peer dependency imported as a real ES module (so it
 * must be present at build). Domain-free: the response type + its validator, the
 * URL, headers/form-data and all labels are supplied by the caller. Generalized
 * from kavula's FileUpload.
 * @template TResp
 */
export declare class DropzoneUpload<TResp> extends Card {
    /**
     * default upload file limit
     */
    static DEFAULT_FILE_LIMIT: number;
    /**
     * default max file size (MB)
     */
    static DEFAULT_MAX_FILESIZE_MB: number;
    /**
     * drop area
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _dropArea: JQuery<HTMLDivElement>;
    /**
     * total progress wrapper
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _totalProgress: JQuery<HTMLDivElement>;
    /**
     * per-file previews container
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _previewsContainer: JQuery<HTMLDivElement>;
    /**
     * dropzone instance
     * @protected
     * @member {Dropzone}
     */
    protected _dropzone: Dropzone;
    /**
     * request headers forwarded with each upload
     * @protected
     * @member {Map<string, string>}
     */
    protected _headerData: Map<string, string>;
    /**
     * form-data fields forwarded with each upload
     * @protected
     * @member {Map<string, string>}
     */
    protected _formData: Map<string, string>;
    /**
     * collected valid responses
     * @protected
     * @member {TResp[]}
     */
    protected _files: TResp[];
    /**
     * response validator
     * @protected
     * @member {DropzoneUploadValidateFn<TResp>}
     */
    protected _validateResponse: DropzoneUploadValidateFn<TResp>;
    /**
     * on-sending handler
     * @protected
     * @member {DropzoneUploadOnSendingFn|null}
     */
    protected _onSending: DropzoneUploadOnSendingFn | null;
    /**
     * on-finish handler
     * @protected
     * @member {DropzoneUploadOnFinishFn<TResp>|null}
     */
    protected _onFinish: DropzoneUploadOnFinishFn<TResp> | null;
    /**
     * file limit
     * @protected
     * @member {number}
     */
    protected _fileLimit: number;
    /**
     * Constructor
     * @param {DropzoneUploadOptions<TResp>} opt
     */
    constructor(opt: DropzoneUploadOptions<TResp>);
    /**
     * Build a Dropzone preview-row template.
     * @protected
     * @returns {string}
     */
    protected _buildPreviewTemplate(): string;
    /**
     * Toggle the disabled visual state on the drop area.
     * @param {boolean} disabled
     * @protected
     */
    protected _setDropAreaDisabled(disabled: boolean): void;
    /**
     * Add a form-data field forwarded with each request.
     * @param {string} key
     * @param {string} value
     */
    addFormData(key: string, value: string): void;
    /**
     * Bulk-add form-data fields.
     * @param {Map<string, string>} list
     */
    addFormDataList(list: Map<string, string>): void;
    /**
     * Add a request header forwarded with each request.
     * @param {string} key
     * @param {string} value
     */
    addHeaderData(key: string, value: string): void;
    /**
     * Bulk-add request headers.
     * @param {Map<string, string>} list
     */
    addHeaderDataList(list: Map<string, string>): void;
    /**
     * Clear stored form/header data.
     */
    clearFormData(): void;
    /**
     * Set the on-sending handler.
     * @param {DropzoneUploadOnSendingFn|null} event
     */
    setOnSending(event: DropzoneUploadOnSendingFn | null): void;
    /**
     * Set the on-finish handler.
     * @param {DropzoneUploadOnFinishFn<TResp>|null} event
     */
    setOnFinish(event: DropzoneUploadOnFinishFn<TResp> | null): void;
    /**
     * Snapshot of successfully uploaded responses.
     * @returns {TResp[]}
     */
    getUploadedFiles(): TResp[];
    /**
     * The underlying Dropzone instance.
     * @returns {Dropzone}
     */
    getDropzone(): Dropzone;
    /**
     * Feed a File into the upload pipeline programmatically (e.g. a
     * camera-captured JPEG).
     * @param {File} file
     */
    addFile(file: File): void;
    /**
     * Hide the drop area (e.g. when the source is not a user drop).
     */
    hideDropArea(): void;
    /**
     * Tear down the underlying Dropzone instance.
     */
    destroy(): void;
}
