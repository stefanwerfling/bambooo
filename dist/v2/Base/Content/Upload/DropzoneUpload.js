"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DropzoneUpload = void 0;
const dropzone_1 = __importDefault(require("dropzone"));
const Card_js_1 = require("../Card/Card.js");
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
class DropzoneUpload extends Card_js_1.Card {
    /**
     * default upload file limit
     */
    static DEFAULT_FILE_LIMIT = 1;
    /**
     * default max file size (MB)
     */
    static DEFAULT_MAX_FILESIZE_MB = 100;
    /**
     * drop area
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _dropArea;
    /**
     * total progress wrapper
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _totalProgress;
    /**
     * per-file previews container
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _previewsContainer;
    /**
     * dropzone instance
     * @protected
     * @member {Dropzone}
     */
    _dropzone;
    /**
     * request headers forwarded with each upload
     * @protected
     * @member {Map<string, string>}
     */
    _headerData = new Map();
    /**
     * form-data fields forwarded with each upload
     * @protected
     * @member {Map<string, string>}
     */
    _formData = new Map();
    /**
     * collected valid responses
     * @protected
     * @member {TResp[]}
     */
    _files = [];
    /**
     * response validator
     * @protected
     * @member {DropzoneUploadValidateFn<TResp>}
     */
    _validateResponse;
    /**
     * on-sending handler
     * @protected
     * @member {DropzoneUploadOnSendingFn|null}
     */
    _onSending = null;
    /**
     * on-finish handler
     * @protected
     * @member {DropzoneUploadOnFinishFn<TResp>|null}
     */
    _onFinish = null;
    /**
     * file limit
     * @protected
     * @member {number}
     */
    _fileLimit;
    /**
     * Constructor
     * @param {DropzoneUploadOptions<TResp>} opt
     */
    constructor(opt) {
        const options = opt;
        options.bodyType = Card_js_1.CardBodyType.none;
        options.cardType = Card_js_1.CardType.none;
        options.cardLine = Card_js_1.CardLine.none;
        options.headerVisible = false;
        super(options);
        this._fileLimit = options.fileLimit ?? DropzoneUpload.DEFAULT_FILE_LIMIT;
        this._validateResponse = options.validateResponse ?? ((_response) => true);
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
        this._dropArea = jQuery('<div class="text-center p-4 rounded bg-light dz-clickable"/>')
            .css({
            border: '2px dashed #ced4da',
            cursor: 'pointer',
            transition: 'background-color .15s ease-in-out, border-color .15s ease-in-out'
        })
            .appendTo(body);
        this._dropArea.on('mouseenter', () => {
            if (!this._dropArea.hasClass('disabled')) {
                this._dropArea.css({ 'background-color': '#e9ecef', 'border-color': '#adb5bd' });
            }
        });
        this._dropArea.on('mouseleave', () => {
            if (!this._dropArea.hasClass('disabled')) {
                this._dropArea.css({ 'background-color': '', 'border-color': '#ced4da' });
            }
        });
        jQuery('<i class="fas fa-cloud-upload-alt fa-3x text-muted mb-2 d-block"/>').appendTo(this._dropArea);
        jQuery('<p class="mb-1 fw-bold"/>').text(options.dropHint ?? 'Drop files here or click to choose').appendTo(this._dropArea);
        const limitText = (options.maxFilesText ?? 'Max {n} file(s) · up to {size} MB')
            .replace('{n}', `${this._fileLimit}`)
            .replace('{size}', `${maxSizeMB}`);
        jQuery(`<small class="text-muted d-block">${limitText}</small>`).appendTo(this._dropArea);
        this._totalProgress = jQuery('<div class="progress mt-3 d-none" style="height: 6px;">' +
            '<div class="progress-bar bg-success progress-bar-striped progress-bar-animated" role="progressbar" style="width: 0%;"></div>' +
            '</div>').appendTo(body);
        this._previewsContainer = jQuery(`<div class="dz-previews mt-2" id="${previewsId}"/>`).appendTo(body);
        dropzone_1.default.autoDiscover = false;
        this._dropzone = new dropzone_1.default(this._dropArea[0], {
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
        this._dropzone.on('addedfile', () => {
            if (this._dropzone.files.length >= this._fileLimit) {
                this._setDropAreaDisabled(true);
            }
        });
        this._dropzone.on('removedfile', () => {
            if (this._dropzone.files.length < this._fileLimit) {
                this._setDropAreaDisabled(false);
            }
        });
        this._dropzone.on('totaluploadprogress', (progress) => {
            this._totalProgress.removeClass('d-none');
            this._totalProgress.find('.progress-bar').css('width', `${progress}%`);
        });
        this._dropzone.on('sending', async (file, xhr, formData) => {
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
        this._dropzone.on('success', (_file, response) => {
            if (this._validateResponse(response)) {
                this._files.push(response);
            }
        });
        this._dropzone.on('queuecomplete', async () => {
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
    _buildPreviewTemplate() {
        const root = jQuery('<div class="dz-preview d-flex align-items-center mt-2 p-2 border rounded bg-white"/>');
        jQuery('<div class="me-3 d-flex align-items-center justify-content-center" style="width:60px;height:60px;flex-shrink:0;background:#f4f6f9;overflow:hidden;border-radius:4px;">' +
            '<img data-dz-thumbnail style="max-width:100%;max-height:100%;"/>' +
            '</div>').appendTo(root);
        const info = jQuery('<div class="flex-grow-1 me-3 text-break" style="min-width:0;"/>').appendTo(root);
        jQuery('<div class="d-flex justify-content-between align-items-baseline">' +
            '<span class="fw-bold me-2 text-truncate" data-dz-name></span>' +
            '<small class="text-muted text-nowrap" data-dz-size></small>' +
            '</div>').appendTo(info);
        jQuery('<div class="progress mt-1" style="height:4px;">' +
            '<div class="progress-bar bg-info" role="progressbar" style="width:0%;" data-dz-uploadprogress></div>' +
            '</div>').appendTo(info);
        jQuery('<small class="text-danger d-block mt-1" data-dz-errormessage></small>').appendTo(info);
        jQuery('<button type="button" class="btn btn-sm btn-outline-danger" data-dz-remove><i class="fas fa-times"></i></button>').appendTo(root);
        return root[0].outerHTML;
    }
    /**
     * Toggle the disabled visual state on the drop area.
     * @param {boolean} disabled
     * @protected
     */
    _setDropAreaDisabled(disabled) {
        if (disabled) {
            this._dropArea.addClass('disabled').css({
                'pointer-events': 'none',
                'opacity': '0.5'
            });
        }
        else {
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
    addFormData(key, value) {
        this._formData.set(key, value);
    }
    /**
     * Bulk-add form-data fields.
     * @param {Map<string, string>} list
     */
    addFormDataList(list) {
        for (const [key, value] of list) {
            this._formData.set(key, value);
        }
    }
    /**
     * Add a request header forwarded with each request.
     * @param {string} key
     * @param {string} value
     */
    addHeaderData(key, value) {
        this._headerData.set(key, value);
    }
    /**
     * Bulk-add request headers.
     * @param {Map<string, string>} list
     */
    addHeaderDataList(list) {
        for (const [key, value] of list) {
            this._headerData.set(key, value);
        }
    }
    /**
     * Clear stored form/header data.
     */
    clearFormData() {
        this._headerData.clear();
        this._formData.clear();
    }
    /**
     * Set the on-sending handler.
     * @param {DropzoneUploadOnSendingFn|null} event
     */
    setOnSending(event) {
        this._onSending = event;
    }
    /**
     * Set the on-finish handler.
     * @param {DropzoneUploadOnFinishFn<TResp>|null} event
     */
    setOnFinish(event) {
        this._onFinish = event;
    }
    /**
     * Snapshot of successfully uploaded responses.
     * @returns {TResp[]}
     */
    getUploadedFiles() {
        return [...this._files];
    }
    /**
     * The underlying Dropzone instance.
     * @returns {Dropzone}
     */
    getDropzone() {
        return this._dropzone;
    }
    /**
     * Feed a File into the upload pipeline programmatically (e.g. a
     * camera-captured JPEG).
     * @param {File} file
     */
    addFile(file) {
        this._dropzone.addFile(file);
    }
    /**
     * Hide the drop area (e.g. when the source is not a user drop).
     */
    hideDropArea() {
        this._dropArea.hide();
    }
    /**
     * Tear down the underlying Dropzone instance.
     */
    destroy() {
        this._dropzone.destroy();
    }
}
exports.DropzoneUpload = DropzoneUpload;
