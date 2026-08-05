import { ModalDialog, ModalDialogEventFn, ModalDialogOptions } from '../../Modal/ModalDialog.js';
import { StepperLinear } from '../Stepper/StepperLinear.js';
import { CameraCaptureWidget, CameraCaptureWidgetOptions } from '../Camera/CameraCaptureWidget.js';
import { DropzoneUpload, DropzoneUploadOptions } from '../Upload/DropzoneUpload.js';
/**
 * Called with the chosen value once a source path finishes.
 */
export type ImageDialogOnFinishFn = (value: string) => Promise<void> | void;
/**
 * Extracts the stored value (e.g. a file id) from an upload response.
 * @template TResp
 */
export type ImageDialogExtractValueFn<TResp> = (response: TResp) => string;
/**
 * ImageDialog options
 * @template TResp
 */
export type ImageDialogOptions<TResp> = ModalDialogOptions & {
    /**
     * Options for the wrapped {@link DropzoneUpload} (must include `url`). Used
     * by both the file-upload and the camera path.
     * @member {DropzoneUploadOptions<TResp>}
     */
    upload: DropzoneUploadOptions<TResp>;
    /**
     * Extract the value from the first successful upload response.
     * @member {ImageDialogExtractValueFn<TResp>}
     */
    extractValue: ImageDialogExtractValueFn<TResp>;
    /**
     * Called with the value once a source path finishes.
     * @member {ImageDialogOnFinishFn}
     */
    onFinish?: ImageDialogOnFinishFn;
    /**
     * Offer the camera source. Default: true.
     * @member {boolean}
     */
    withCamera?: boolean;
    /**
     * Camera widget options.
     * @member {CameraCaptureWidgetOptions}
     */
    camera?: CameraCaptureWidgetOptions;
    /**
     * Source-step label. Default: 'Source'.
     * @member {string}
     */
    sourceLabel?: string;
    /**
     * Picture-step label. Default: 'Picture'.
     * @member {string}
     */
    pictureLabel?: string;
    /**
     * File-upload button label. Default: 'File upload'.
     * @member {string}
     */
    uploadLabel?: string;
    /**
     * Camera button label. Default: 'Take photo'.
     * @member {string}
     */
    cameraLabel?: string;
};
/**
 * ImageDialog — a two-step source picker (File upload OR camera) that feeds the
 * same {@link DropzoneUpload} endpoint and reports the resulting value via
 * {@link ImageDialogOnFinishFn}, so callers don't distinguish the sources.
 * Generalized from kavula's ImageDialog (generic response type + injected value
 * extraction; domain endpoint/headers supplied via the upload options).
 * @template TResp
 */
export declare class ImageDialog<TResp> extends ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
    /**
     * stepper
     * @protected
     * @member {StepperLinear}
     */
    protected _stepper: StepperLinear;
    /**
     * picture step body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _stepPicture: JQuery<HTMLDivElement>;
    /**
     * active camera widget
     * @protected
     * @member {CameraCaptureWidget|null}
     */
    protected _activeCamera: CameraCaptureWidget | null;
    /**
     * upload options
     * @protected
     * @member {DropzoneUploadOptions<TResp>}
     */
    protected _uploadOptions: DropzoneUploadOptions<TResp>;
    /**
     * value extractor
     * @protected
     * @member {ImageDialogExtractValueFn<TResp>}
     */
    protected _extractValue: ImageDialogExtractValueFn<TResp>;
    /**
     * camera options
     * @protected
     * @member {CameraCaptureWidgetOptions}
     */
    protected _cameraOptions: CameraCaptureWidgetOptions;
    /**
     * finish handler
     * @protected
     * @member {ImageDialogOnFinishFn|null}
     */
    protected _onFinish: ImageDialogOnFinishFn | null;
    /**
     * Constructor
     * @param {ImageDialogOptions<TResp>} opt
     */
    constructor(opt: ImageDialogOptions<TResp>);
    /**
     * Set the finish handler.
     * @param {ImageDialogOnFinishFn|null} event
     */
    setOnFinish(event: ImageDialogOnFinishFn | null): void;
    /**
     * Start the file-upload source path.
     * @protected
     */
    protected _startUpload(): void;
    /**
     * Start the camera source path (captures a frame into the hidden upload).
     * @protected
     */
    protected _startCamera(): void;
    /**
     * Report the extracted value and close.
     * @param {TResp} response
     * @protected
     */
    protected _fireFinish(response: TResp): Promise<void>;
    /**
     * Build a DropzoneUpload mounted in the given step body.
     * @param {JQuery<HTMLDivElement>} parent
     * @protected
     * @returns {DropzoneUpload<TResp>}
     */
    protected _makeUpload(parent: JQuery<HTMLDivElement>): DropzoneUpload<TResp>;
    /**
     * Empty the picture step and release any open camera stream.
     * @protected
     * @returns {JQuery<HTMLDivElement>}
     */
    protected _resetPictureStep(): JQuery<HTMLDivElement>;
    /**
     * Stop + drop the active camera (if any).
     * @protected
     */
    protected _releaseCamera(): void;
    /**
     * Hide the dialog and release the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden?: ModalDialogEventFn): void;
}
