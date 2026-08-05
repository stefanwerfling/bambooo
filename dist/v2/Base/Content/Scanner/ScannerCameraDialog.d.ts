import { ModalDialog, ModalDialogEventFn, ModalDialogOptions } from '../../Modal/ModalDialog.js';
import { ScannerCameraWidget, ScannerCameraWidgetOnCodeEvent, ScannerCameraWidgetOptions } from './ScannerCameraWidget.js';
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
export declare class ScannerCameraDialog extends ModalDialog {
    /**
     * instance counter for unique modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number;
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
    protected _transformCode: ScannerCameraTransformFn | null;
    /**
     * Constructor
     * @param {ScannerCameraDialogOptions} opt
     */
    constructor(opt?: ScannerCameraDialogOptions);
    /**
     * Set the code handler (applies `transformCode` if configured).
     * @param {ScannerCameraWidgetOnCodeEvent|null} event
     */
    setOnCodeEvent(event: ScannerCameraWidgetOnCodeEvent | null): void;
    /**
     * The wrapped scanner widget.
     * @returns {ScannerCameraWidget}
     */
    getCamera(): ScannerCameraWidget;
    /**
     * Write a line to the scanner's diagnostic log panel.
     * @param {string} message
     */
    log(message: string): void;
    /**
     * Show the dialog and start the camera.
     */
    show(): void;
    /**
     * Hide the dialog and stop the camera.
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden?: ModalDialogEventFn): void;
    /**
     * Tear down the dialog and stop the camera.
     */
    destroy(): void;
}
