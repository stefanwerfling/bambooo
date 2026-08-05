"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageDialog = void 0;
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ButtonDefault_js_1 = require("../Button/ButtonDefault.js");
const Button_js_1 = require("../Form/Button.js");
const Card_js_1 = require("../Card/Card.js");
const FormRow_js_1 = require("../Form/FormRow.js");
const StepperLinear_js_1 = require("../Stepper/StepperLinear.js");
const CameraCaptureWidget_js_1 = require("../Camera/CameraCaptureWidget.js");
const DropzoneUpload_js_1 = require("../Upload/DropzoneUpload.js");
/**
 * ImageDialog — a two-step source picker (File upload OR camera) that feeds the
 * same {@link DropzoneUpload} endpoint and reports the resulting value via
 * {@link ImageDialogOnFinishFn}, so callers don't distinguish the sources.
 * Generalized from kavula's ImageDialog (generic response type + injected value
 * extraction; domain endpoint/headers supplied via the upload options).
 * @template TResp
 */
class ImageDialog extends ModalDialog_js_1.ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * stepper
     * @protected
     * @member {StepperLinear}
     */
    _stepper;
    /**
     * picture step body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _stepPicture;
    /**
     * active camera widget
     * @protected
     * @member {CameraCaptureWidget|null}
     */
    _activeCamera = null;
    /**
     * upload options
     * @protected
     * @member {DropzoneUploadOptions<TResp>}
     */
    _uploadOptions;
    /**
     * value extractor
     * @protected
     * @member {ImageDialogExtractValueFn<TResp>}
     */
    _extractValue;
    /**
     * camera options
     * @protected
     * @member {CameraCaptureWidgetOptions}
     */
    _cameraOptions;
    /**
     * finish handler
     * @protected
     * @member {ImageDialogOnFinishFn|null}
     */
    _onFinish = null;
    /**
     * Constructor
     * @param {ImageDialogOptions<TResp>} opt
     */
    constructor(opt) {
        const options = opt;
        options.modalType = options.modalType ?? ModalDialog_js_1.ModalDialogType.large;
        options.id = options.id ?? `imageDialog${++ImageDialog._counter}`;
        super(options);
        this.setTitle(options.title ?? 'Add image');
        this._uploadOptions = options.upload;
        this._extractValue = options.extractValue;
        this._cameraOptions = options.camera ?? {};
        if (options.onFinish !== undefined) {
            this._onFinish = options.onFinish;
        }
        this._stepper = new StepperLinear_js_1.StepperLinear({});
        this._stepper.appendTo(this._body);
        const stepChooseSrc = this._stepper.addStep(options.sourceLabel ?? 'Source', 1);
        this._stepPicture = this._stepper.addStep(options.pictureLabel ?? 'Picture', 2);
        const cardSrc = new Card_js_1.Card({
            bodyType: Card_js_1.CardBodyType.none,
            headerVisible: false
        });
        cardSrc.appendTo(stepChooseSrc);
        const rowSource = new FormRow_js_1.FormRow({});
        rowSource.appendTo(cardSrc.getBodyElement());
        const btnUpload = new ButtonDefault_js_1.ButtonDefault({
            title: options.uploadLabel ?? 'File upload',
            icon: 'fa-upload',
            btnClass: ButtonClass_js_1.ButtonClass.default,
            shape: Button_js_1.ButtonShape.flat
        });
        btnUpload.appendTo(rowSource.createAutoCol());
        btnUpload.setOnClickFn(() => this._startUpload());
        if (options.withCamera !== false) {
            const btnCamera = new ButtonDefault_js_1.ButtonDefault({
                title: options.cameraLabel ?? 'Take photo',
                icon: 'fa-camera',
                btnClass: ButtonClass_js_1.ButtonClass.default,
                shape: Button_js_1.ButtonShape.flat
            });
            btnCamera.appendTo(rowSource.createAutoCol());
            btnCamera.setOnClickFn(() => this._startCamera());
        }
        this._stepper.load();
    }
    /**
     * Set the finish handler.
     * @param {ImageDialogOnFinishFn|null} event
     */
    setOnFinish(event) {
        this._onFinish = event;
    }
    /**
     * Start the file-upload source path.
     * @protected
     */
    _startUpload() {
        const stepBody = this._resetPictureStep();
        const upload = this._makeUpload(stepBody);
        this._stepper.next();
        upload.setOnFinish(async (files) => {
            if (files.length > 0) {
                await this._fireFinish(files[0]);
            }
        });
    }
    /**
     * Start the camera source path (captures a frame into the hidden upload).
     * @protected
     */
    _startCamera() {
        const stepBody = this._resetPictureStep();
        const camera = new CameraCaptureWidget_js_1.CameraCaptureWidget(this._cameraOptions);
        camera.appendTo(stepBody);
        this._activeCamera = camera;
        const upload = this._makeUpload(stepBody);
        upload.hideDropArea();
        upload.setOnFinish(async (files) => {
            if (files.length > 0) {
                await this._fireFinish(files[0]);
            }
        });
        camera.setOnCapture((file) => {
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
    async _fireFinish(response) {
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
    _makeUpload(parent) {
        const upload = new DropzoneUpload_js_1.DropzoneUpload(this._uploadOptions);
        upload.appendTo(parent);
        return upload;
    }
    /**
     * Empty the picture step and release any open camera stream.
     * @protected
     * @returns {JQuery<HTMLDivElement>}
     */
    _resetPictureStep() {
        this._releaseCamera();
        return this._stepPicture.empty();
    }
    /**
     * Stop + drop the active camera (if any).
     * @protected
     */
    _releaseCamera() {
        if (this._activeCamera !== null) {
            this._activeCamera.stop();
            this._activeCamera = null;
        }
    }
    /**
     * Hide the dialog and release the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden) {
        super.hide(onHidden);
        this._releaseCamera();
    }
}
exports.ImageDialog = ImageDialog;
