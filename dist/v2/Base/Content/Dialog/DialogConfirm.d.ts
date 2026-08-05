import { ModalDialog, ModalDialogOptions, ModalDialogType } from '../../Modal/ModalDialog';
import { ButtonClass } from '../Button/ButtonClass';
/**
 * DialogConfirmClickFn
 */
export type DialogConfirmClickFn = (event: JQuery.ClickEvent, dialog: DialogConfirm) => void;
/**
 * DialogConfirm options
 */
export type DialogConfirmOptions = ModalDialogOptions & {
    buttonType?: ButtonClass;
    /**
     * message content
     * @member {JQuery|string}
     */
    message?: JQuery | string;
    /**
     * ok click function
     * @member {DialogConfirmClickFn}
     */
    clickOk?: DialogConfirmClickFn;
    /**
     * cancel click function
     * @member {DialogConfirmClickFn}
     */
    clickCancel?: DialogConfirmClickFn;
    /**
     * ok button title
     * @member {string}
     */
    buttonOkTitle?: string;
};
/**
 * DialogConfirm object
 */
export declare class DialogConfirm extends ModalDialog {
    /**
     * body card
     * @protected
     * @member {JQuery}
     */
    protected _bodyCard: JQuery;
    /**
     * button ok
     * @protected
     * @member {JQuery}
     */
    protected _btnOk: JQuery;
    /**
     * ok click function
     * @protected
     * @member {DialogConfirmClickFn|null}
     */
    protected _okFn: DialogConfirmClickFn | null;
    /**
     * cancel click function
     * @protected
     * @member {DialogConfirmClickFn|null}
     */
    protected _cancelFn: DialogConfirmClickFn | null;
    /**
     * Constructor
     * @param {DialogConfirmOptions} opt
     */
    constructor(opt?: DialogConfirmOptions);
    /**
     * setMessage
     * @param {JQuery|string} message
     */
    setMessage(message: JQuery | string): void;
    /**
     * setClickOk
     * @param {DialogConfirmClickFn} click
     */
    setClickOk(click: DialogConfirmClickFn): void;
    /**
     * setClickCancel
     * @param {DialogConfirmClickFn} click
     */
    setClickCancel(click: DialogConfirmClickFn): void;
    /**
     * setButtonOkTitle
     * @param {string} title
     */
    setButtonOkTitle(title: string): void;
    /**
     * confirm
     * @param {string} id
     * @param {ModalDialogType} modalType
     * @param {string} title
     * @param {JQuery|string} message
     * @param {DialogConfirmClickFn} clickOk
     * @param {DialogConfirmClickFn} clickCancel
     * @param {string} buttonOkTitle
     * @param {ButtonClass} buttonType
     */
    static confirm(id: string, modalType: ModalDialogType, title: string, message: JQuery | string, clickOk: DialogConfirmClickFn, clickCancel?: DialogConfirmClickFn, buttonOkTitle?: string, buttonType?: ButtonClass): void;
}
