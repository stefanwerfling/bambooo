import {ModalDialog, ModalDialogEventFn, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog.js';
import {ScannerCameraWidget, ScannerCameraWidgetOnCodeEvent, ScannerCameraWidgetOptions} from './ScannerCameraWidget.js';

/**
 * Optionally transform a scanned payload before it is forwarded (e.g. strip a
 * URL prefix).
 */
export type ScannerCameraTransformFn = (code: string) => string;

/**
 * ScannerCameraDialog options
 */
export type ScannerCameraDialogOptions = ModalDialogOptions & {

    /**
     * Options for the wrapped {@link ScannerCameraWidget}.
     * @member {ScannerCameraWidgetOptions}
     */
    scanner?: ScannerCameraWidgetOptions;

    /**
     * Code-detected handler.
     * @member {ScannerCameraWidgetOnCodeEvent}
     */
    onCodeEvent?: ScannerCameraWidgetOnCodeEvent;

    /**
     * Transform the payload before forwarding it.
     * @member {ScannerCameraTransformFn}
     */
    transformCode?: ScannerCameraTransformFn;

    /**
     * Close button label. Default: 'Close'.
     * @member {string}
     */
    closeLabel?: string;
};

/**
 * ScannerCameraDialog — a modal wrapping a {@link ScannerCameraWidget}. Starts
 * the camera on show, releases it on every close path (X / footer / backdrop /
 * ESC / destroy). Generalized from kavula's ScannerCameraDialog (dropped the
 * domain `splitQuestionMark`/`matchesArticleCode` in favour of an optional
 * `transformCode`).
 */
export class ScannerCameraDialog extends ModalDialog {

    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

    /**
     * wrapped scanner widget
     * @protected
     * @member {ScannerCameraWidget}
     */
    protected _camera: ScannerCameraWidget;

    /**
     * payload transform
     * @protected
     * @member {ScannerCameraTransformFn|null}
     */
    protected _transformCode: ScannerCameraTransformFn|null = null;

    /**
     * Constructor
     * @param {ScannerCameraDialogOptions} opt
     */
    public constructor(opt?: ScannerCameraDialogOptions) {
        let options: ScannerCameraDialogOptions = {};

        if (opt) {
            options = opt;
        }

        options.modalType = options.modalType ?? ModalDialogType.large;
        options.id = options.id ?? `scannerCameraDialog${++ScannerCameraDialog._counter}`;

        super(options);

        if (options.transformCode !== undefined) {
            this._transformCode = options.transformCode;
        }

        this.setTitle(options.title ?? 'Scan code');
        this._header_title.prepend(jQuery('<i class="fas fa-barcode me-2"/>'));

        const bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);

        this._camera = new ScannerCameraWidget(options.scanner);
        this._camera.appendTo(bodyCard);

        this.addButtonClose(options.closeLabel ?? 'Close');

        // Release the camera on EVERY close path — backdrop/ESC dismiss only
        // fire hidden.bs.modal, not the overridden hide(). stop() is idempotent.
        this._element.on('hidden.bs.modal', (): void => this._camera.stop());

        if (options.onCodeEvent !== undefined) {
            this.setOnCodeEvent(options.onCodeEvent);
        }
    }

    /**
     * Set the code handler (applies `transformCode` if configured).
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    public setOnCodeEvent(event: ScannerCameraWidgetOnCodeEvent|null): void {
        if (event === null) {
            this._camera.setOnCodeEvent(null);
            return;
        }

        this._camera.setOnCodeEvent((code, format): void => {
            const actualCode = this._transformCode !== null ? this._transformCode(code) : code;
            event(actualCode, format);
        });
    }

    /**
     * The wrapped scanner widget.
     * @returns {ScannerCameraWidget}
     */
    public getCamera(): ScannerCameraWidget {
        return this._camera;
    }

    /**
     * Write a line to the scanner's diagnostic log panel.
     * @param {string} message
     */
    public log(message: string): void {
        this._camera.log(message);
    }

    /**
     * Show the dialog and start the camera.
     */
    public override show(): void {
        super.show();
        this._camera.start();
    }

    /**
     * Hide the dialog and stop the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    public override hide(onHidden?: ModalDialogEventFn): void {
        super.hide(onHidden);
        this._camera.stop();
    }

    /**
     * Tear down the dialog and stop the camera.
     */
    public override destroy(): void {
        this._camera.stop();
        super.destroy();
    }

}
