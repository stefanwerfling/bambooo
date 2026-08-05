import {ModalDialog, ModalDialogEventFn, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog.js';
import {ButtonClass} from '../Button/ButtonClass.js';
import {ButtonDefault} from '../Button/ButtonDefault.js';
import {ButtonShape} from '../Form/Button.js';
import {Card, CardBodyType} from '../Card/Card.js';
import {FormRow} from '../Form/FormRow.js';
import {StepperLinear} from '../Stepper/StepperLinear.js';
import {CameraCaptureWidget, CameraCaptureWidgetOptions} from '../Camera/CameraCaptureWidget.js';
import {DropzoneUpload, DropzoneUploadOptions} from '../Upload/DropzoneUpload.js';

/**
 * Called with the chosen value once a source path finishes.
 */
export type ImageDialogOnFinishFn = (value: string) => Promise<void>|void;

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
export class ImageDialog<TResp> extends ModalDialog {

    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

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
    protected _activeCamera: CameraCaptureWidget|null = null;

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
    protected _onFinish: ImageDialogOnFinishFn|null = null;

    /**
     * Constructor
     * @param {ImageDialogOptions<TResp>} opt
     */
    public constructor(opt: ImageDialogOptions<TResp>) {
        const options: ImageDialogOptions<TResp> = opt;

        options.modalType = options.modalType ?? ModalDialogType.large;
        options.id = options.id ?? `imageDialog${++ImageDialog._counter}`;

        super(options);

        this.setTitle(options.title ?? 'Add image');

        this._uploadOptions = options.upload;
        this._extractValue = options.extractValue;
        this._cameraOptions = options.camera ?? {};

        if (options.onFinish !== undefined) {
            this._onFinish = options.onFinish;
        }

        this._stepper = new StepperLinear({});
        this._stepper.appendTo(this._body);

        const stepChooseSrc = this._stepper.addStep(options.sourceLabel ?? 'Source', 1);
        this._stepPicture = this._stepper.addStep(options.pictureLabel ?? 'Picture', 2);

        const cardSrc = new Card({
            bodyType: CardBodyType.none,
            headerVisible: false
        });
        cardSrc.appendTo(stepChooseSrc);

        const rowSource = new FormRow({});
        rowSource.appendTo(cardSrc.getBodyElement());

        const btnUpload = new ButtonDefault({
            title: options.uploadLabel ?? 'File upload',
            icon: 'fa-upload',
            btnClass: ButtonClass.default,
            shape: ButtonShape.flat
        });
        btnUpload.appendTo(rowSource.createAutoCol());
        btnUpload.setOnClickFn((): void => this._startUpload());

        if (options.withCamera !== false) {
            const btnCamera = new ButtonDefault({
                title: options.cameraLabel ?? 'Take photo',
                icon: 'fa-camera',
                btnClass: ButtonClass.default,
                shape: ButtonShape.flat
            });
            btnCamera.appendTo(rowSource.createAutoCol());
            btnCamera.setOnClickFn((): void => this._startCamera());
        }

        this._stepper.load();
    }

    /**
     * Set the finish handler.
     * @param {ImageDialogOnFinishFn|null} event
     */
    public setOnFinish(event: ImageDialogOnFinishFn|null): void {
        this._onFinish = event;
    }

    /**
     * Start the file-upload source path.
     * @protected
     */
    protected _startUpload(): void {
        const stepBody = this._resetPictureStep();
        const upload = this._makeUpload(stepBody);

        this._stepper.next();

        upload.setOnFinish(async(files): Promise<void> => {
            if (files.length > 0) {
                await this._fireFinish(files[0]);
            }
        });
    }

    /**
     * Start the camera source path (captures a frame into the hidden upload).
     * @protected
     */
    protected _startCamera(): void {
        const stepBody = this._resetPictureStep();

        const camera = new CameraCaptureWidget(this._cameraOptions);
        camera.appendTo(stepBody);
        this._activeCamera = camera;

        const upload = this._makeUpload(stepBody);
        upload.hideDropArea();

        upload.setOnFinish(async(files): Promise<void> => {
            if (files.length > 0) {
                await this._fireFinish(files[0]);
            }
        });

        camera.setOnCapture((file): void => {
            camera.stop();
            upload.addFile(file);
        });

        this._stepper.next();
        void camera.start();
    }

    /**
     * Report the extracted value and close.
     * @param {TResp} response
     * @protected
     */
    protected async _fireFinish(response: TResp): Promise<void> {
        if (this._onFinish !== null) {
            await this._onFinish(this._extractValue(response));
        }

        this.hide();
    }

    /**
     * Build a DropzoneUpload mounted in the given step body.
     * @param {JQuery<HTMLDivElement>} parent
     * @protected
     * @returns {DropzoneUpload<TResp>}
     */
    protected _makeUpload(parent: JQuery<HTMLDivElement>): DropzoneUpload<TResp> {
        const upload = new DropzoneUpload<TResp>(this._uploadOptions);
        upload.appendTo(parent);
        return upload;
    }

    /**
     * Empty the picture step and release any open camera stream.
     * @protected
     * @returns {JQuery<HTMLDivElement>}
     */
    protected _resetPictureStep(): JQuery<HTMLDivElement> {
        this._releaseCamera();
        return this._stepPicture.empty();
    }

    /**
     * Stop + drop the active camera (if any).
     * @protected
     */
    protected _releaseCamera(): void {
        if (this._activeCamera !== null) {
            this._activeCamera.stop();
            this._activeCamera = null;
        }
    }

    /**
     * Hide the dialog and release the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    public override hide(onHidden?: ModalDialogEventFn): void {
        super.hide(onHidden);
        this._releaseCamera();
    }

}
