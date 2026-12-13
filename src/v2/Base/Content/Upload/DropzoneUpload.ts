import Dropzone, {DropzoneFile} from 'dropzone';
import {Card, CardBodyType, CardLine, CardOptions, CardType} from '../Card/Card.js';

/**
 * Called before each request is sent (add extra form fields here).
 */
export type DropzoneUploadOnSendingFn = (file: DropzoneFile, formData: FormData) => Promise<void>|void;

/**
 * Called once the upload queue drains, with the collected valid responses.
 * @template TResp
 */
export type DropzoneUploadOnFinishFn<TResp> = (files: TResp[]) => Promise<void>|void;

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
export class DropzoneUpload<TResp> extends Card {

    /**
     * default upload file limit
     */
    public static DEFAULT_FILE_LIMIT = 1;

    /**
     * default max file size (MB)
     */
    public static DEFAULT_MAX_FILESIZE_MB = 100;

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
    protected _headerData: Map<string, string> = new Map<string, string>();

    /**
     * form-data fields forwarded with each upload
     * @protected
     * @member {Map<string, string>}
     */
    protected _formData: Map<string, string> = new Map<string, string>();

    /**
     * collected valid responses
     * @protected
     * @member {TResp[]}
     */
    protected _files: TResp[] = [];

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
    protected _onSending: DropzoneUploadOnSendingFn|null = null;

    /**
     * on-finish handler
     * @protected
     * @member {DropzoneUploadOnFinishFn<TResp>|null}
     */
    protected _onFinish: DropzoneUploadOnFinishFn<TResp>|null = null;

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
    public constructor(opt: DropzoneUploadOptions<TResp>) {
        const options: DropzoneUploadOptions<TResp> = opt;

        options.bodyType = CardBodyType.none;
        options.cardType = CardType.none;
        options.cardLine = CardLine.none;
        options.headerVisible = false;

        super(options);

        this._fileLimit = options.fileLimit ?? DropzoneUpload.DEFAULT_FILE_LIMIT;
        this._validateResponse = options.validateResponse ?? ((_response: unknown): _response is TResp => true);

        if (options.onSending !== undefined) {
            this._onSending = options.onSending;
        }

        if (options.onFinish !== undefined) {
            this._onFinish = options.onFinish;
        }

        const maxSizeMB = options.maxFileSizeMB ?? DropzoneUpload.DEFAULT_MAX_FILESIZE_MB;
        const autoUpload = options.autoUpload ?? true;

        const body = this.getBodyElement();
        const previewsId = `dzpreviews-${this._uniqId()}`;

        this._dropArea = jQuery<HTMLDivElement>('<div class="text-center p-4 rounded bg-light dz-clickable"/>')
            .css({
                border: '2px dashed #ced4da',
                cursor: 'pointer',
                transition: 'background-color .15s ease-in-out, border-color .15s ease-in-out'
            })
            .appendTo(body);

        this._dropArea.on('mouseenter', (): void => {
            if (!this._dropArea.hasClass('disabled')) {
                this._dropArea.css({'background-color': '#e9ecef', 'border-color': '#adb5bd'});
            }
        });

        this._dropArea.on('mouseleave', (): void => {
            if (!this._dropArea.hasClass('disabled')) {
                this._dropArea.css({'background-color': '', 'border-color': '#ced4da'});
            }
        });

        jQuery('<i class="fas fa-cloud-upload-alt fa-3x text-muted mb-2 d-block"/>').appendTo(this._dropArea);
        jQuery('<p class="mb-1 fw-bold"/>').text(options.dropHint ?? 'Drop files here or click to choose').appendTo(this._dropArea);

        const limitText = (options.maxFilesText ?? 'Max {n} file(s) · up to {size} MB')
            .replace('{n}', `${this._fileLimit}`)
            .replace('{size}', `${maxSizeMB}`);
        jQuery(`<small class="text-muted d-block">${limitText}</small>`).appendTo(this._dropArea);

        this._totalProgress = jQuery<HTMLDivElement>(
            '<div class="progress mt-3 d-none" style="height: 6px;">' +
                '<div class="progress-bar bg-success progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%;"></div>' +
            '</div>'
        ).appendTo(body);

        this._previewsContainer = jQuery<HTMLDivElement>(`<div class="dz-previews mt-2" id="${previewsId}"/>`).appendTo(body);

        Dropzone.autoDiscover = false;

        this._dropzone = new Dropzone(this._dropArea[0], {
            url: options.url,
            thumbnailWidth: 80,
            thumbnailHeight: 80,
            parallelUploads: 4,
            previewTemplate: this._buildPreviewTemplate(),
            previewsContainer: this._previewsContainer[0],
            clickable: this._dropArea[0],
            maxFiles: this._fileLimit,
            maxFilesize: maxSizeMB,
            acceptedFiles: options.acceptedFiles,
            chunking: true,
            forceChunking: true,
            chunkSize: 1048576,
            parallelChunkUploads: true,
            retryChunks: true,
            retryChunksLimit: 3,
            addRemoveLinks: false,
            autoQueue: autoUpload,
            autoProcessQueue: autoUpload,
            ...(options.dropzoneOptions ?? {})
        });

        this._dropzone.on('addedfile', (): void => {
            if (this._dropzone.files.length >= this._fileLimit) {
                this._setDropAreaDisabled(true);
            }
        });

        this._dropzone.on('removedfile', (): void => {
            if (this._dropzone.files.length < this._fileLimit) {
                this._setDropAreaDisabled(false);
            }
        });

        this._dropzone.on('totaluploadprogress', (progress): void => {
            this._totalProgress.removeClass('d-none');
            this._totalProgress.find('.progress-bar').css('width', `${progress}%`);
        });

        this._dropzone.on('sending', async(file, xhr, formData): Promise<void> => {
            for (const [key, value] of this._formData) {
                formData.append(key, value);
            }

            for (const [key, value] of this._headerData) {
                xhr.setRequestHeader(key, value);
            }

            if (this._onSending !== null) {
                await this._onSending(file, formData);
            }
        });

        this._dropzone.on('success', (_file, response): void => {
            if (this._validateResponse(response)) {
                this._files.push(response);
            }
        });

        this._dropzone.on('queuecomplete', async(): Promise<void> => {
            this._totalProgress.addClass('d-none');

            if (this._onFinish !== null) {
                await this._onFinish(this._files);
            }
        });
    }

    /**
     * Build a Dropzone preview-row template.
     * @protected
     * @returns {string}
     */
    protected _buildPreviewTemplate(): string {
        const root = jQuery<HTMLDivElement>('<div class="dz-preview d-flex align-items-center mt-2 p-2 border rounded bg-white"/>');

        jQuery(
            '<div class="me-3 d-flex align-items-center justify-content-center" style="width:60px;height:60px;flex-shrink:0;background:#f4f6f9;overflow:hidden;border-radius:4px;">' +
                '<img data-dz-thumbnail style="max-width:100%;max-height:100%;"/>' +
            '</div>'
        ).appendTo(root);

        const info = jQuery('<div class="flex-grow-1 me-3 text-break" style="min-width:0;"/>').appendTo(root);

        jQuery(
            '<div class="d-flex justify-content-between align-items-baseline">' +
                '<span class="fw-bold me-2 text-truncate" data-dz-name></span>' +
                '<small class="text-muted text-nowrap" data-dz-size></small>' +
            '</div>'
        ).appendTo(info);

        jQuery(
            '<div class="progress mt-1" style="height:4px;">' +
                '<div class="progress-bar bg-info" role="progressbar" style="width:0%;" data-dz-uploadprogress></div>' +
            '</div>'
        ).appendTo(info);

        jQuery('<small class="text-danger d-block mt-1" data-dz-errormessage></small>').appendTo(info);

        jQuery(
            '<button type="button" class="btn btn-sm btn-outline-danger" data-dz-remove><i class="fas fa-times"></i></button>'
        ).appendTo(root);

        return root[0].outerHTML;
    }

    /**
     * Toggle the disabled visual state on the drop area.
     * @param {boolean} disabled
     * @protected
     */
    protected _setDropAreaDisabled(disabled: boolean): void {
        if (disabled) {
            this._dropArea.addClass('disabled').css({
                'pointer-events': 'none',
                'opacity': '0.5'
            });
        } else {
            this._dropArea.removeClass('disabled').css({
                'pointer-events': '',
                'opacity': ''
            });
        }
    }

    /**
     * Add a form-data field forwarded with each request.
     * @param {string} key
     * @param {string} value
     */
    public addFormData(key: string, value: string): void {
        this._formData.set(key, value);
    }

    /**
     * Bulk-add form-data fields.
     * @param {Map<string, string>} list
     */
    public addFormDataList(list: Map<string, string>): void {
        for (const [key, value] of list) {
            this._formData.set(key, value);
        }
    }

    /**
     * Add a request header forwarded with each request.
     * @param {string} key
     * @param {string} value
     */
    public addHeaderData(key: string, value: string): void {
        this._headerData.set(key, value);
    }

    /**
     * Bulk-add request headers.
     * @param {Map<string, string>} list
     */
    public addHeaderDataList(list: Map<string, string>): void {
        for (const [key, value] of list) {
            this._headerData.set(key, value);
        }
    }

    /**
     * Clear stored form/header data.
     */
    public clearFormData(): void {
        this._headerData.clear();
        this._formData.clear();
    }

    /**
     * Set the on-sending handler.
     * @param {DropzoneUploadOnSendingFn|null} event
     */
    public setOnSending(event: DropzoneUploadOnSendingFn|null): void {
        this._onSending = event;
    }

    /**
     * Set the on-finish handler.
     * @param {DropzoneUploadOnFinishFn<TResp>|null} event
     */
    public setOnFinish(event: DropzoneUploadOnFinishFn<TResp>|null): void {
        this._onFinish = event;
    }

    /**
     * Snapshot of successfully uploaded responses.
     * @returns {TResp[]}
     */
    public getUploadedFiles(): TResp[] {
        return [...this._files];
    }

    /**
     * The underlying Dropzone instance.
     * @returns {Dropzone}
     */
    public getDropzone(): Dropzone {
        return this._dropzone;
    }

    /**
     * Feed a File into the upload pipeline programmatically (e.g. a
     * camera-captured JPEG).
     * @param {File} file
     */
    public addFile(file: File): void {
        this._dropzone.addFile(file as unknown as DropzoneFile);
    }

    /**
     * Hide the drop area (e.g. when the source is not a user drop).
     */
    public hideDropArea(): void {
        this._dropArea.hide();
    }

    /**
     * Tear down the underlying Dropzone instance.
     */
    public destroy(): void {
        this._dropzone.destroy();
    }

}
