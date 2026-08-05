import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog';
import {ButtonClass} from '../Button/ButtonClass';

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
    message?: JQuery|string;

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
export class DialogConfirm extends ModalDialog {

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
    protected _okFn: DialogConfirmClickFn|null = null;

    /**
     * cancel click function
     * @protected
     * @member {DialogConfirmClickFn|null}
     */
    protected _cancelFn: DialogConfirmClickFn|null = null;

    /**
     * Constructor
     * @param {DialogConfirmOptions} opt
     */
    public constructor(opt?: DialogConfirmOptions) {
        let options: DialogConfirmOptions = {};

        if (opt) {
            options = opt;
        }

        super(options);

        const buttonType = options.buttonType ?? ButtonClass.primary;

        this._bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);

        const btnCancel = jQuery('<button type="button" class="btn btn-default" data-bs-dismiss="modal">Cancel</button>').appendTo(this._footer);
        this._btnOk = jQuery(`<button type="button" class="btn ${buttonType}">Ok</button>`).appendTo(this._footer);

        btnCancel.on('click', (event: JQuery.ClickEvent): void => {
            if (this._cancelFn) {
                this._cancelFn(event, this);
            }
        });

        this._btnOk.on('click', (event: JQuery.ClickEvent): void => {
            if (this._okFn) {
                this._okFn(event, this);
            }
        });

        if (options.message !== undefined) {
            this.setMessage(options.message);
        }

        if (options.clickOk !== undefined) {
            this.setClickOk(options.clickOk);
        }

        if (options.clickCancel !== undefined) {
            this.setClickCancel(options.clickCancel);
        }

        if (options.buttonOkTitle !== undefined) {
            this.setButtonOkTitle(options.buttonOkTitle);
        }
    }

    /**
     * setMessage
     * @param {JQuery|string} message
     */
    public setMessage(message: JQuery|string): void {
        this._bodyCard.empty();
        this._bodyCard.append(message);
    }

    /**
     * setClickOk
     * @param {DialogConfirmClickFn} click
     */
    public setClickOk(click: DialogConfirmClickFn): void {
        this._okFn = click;
    }

    /**
     * setClickCancel
     * @param {DialogConfirmClickFn} click
     */
    public setClickCancel(click: DialogConfirmClickFn): void {
        this._cancelFn = click;
    }

    /**
     * setButtonOkTitle
     * @param {string} title
     */
    public setButtonOkTitle(title: string): void {
        this._btnOk.empty().append(title);
    }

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
    public static confirm(
        id: string,
        modalType: ModalDialogType,
        title: string,
        message: JQuery|string,
        clickOk: DialogConfirmClickFn,
        clickCancel?: DialogConfirmClickFn,
        buttonOkTitle?: string,
        buttonType: ButtonClass = ButtonClass.primary
    ): void {
        const modal = new DialogConfirm({
            id: id,
            modalType: modalType,
            buttonType: buttonType
        });

        modal.setTitle(title);
        modal.setMessage(message);
        modal.setClickOk(clickOk);

        if (clickCancel) {
            modal.setClickCancel(clickCancel);
        }

        if (buttonOkTitle) {
            modal.setButtonOkTitle(buttonOkTitle);
        }

        modal.show();
    }

}
