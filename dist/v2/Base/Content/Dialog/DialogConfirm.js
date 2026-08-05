"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DialogConfirm = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
const ButtonClass_1 = require("../Button/ButtonClass");
/**
 * DialogConfirm object
 */
class DialogConfirm extends ModalDialog_1.ModalDialog {
    /**
     * body card
     * @protected
     * @member {JQuery}
     */
    _bodyCard;
    /**
     * button ok
     * @protected
     * @member {JQuery}
     */
    _btnOk;
    /**
     * ok click function
     * @protected
     * @member {DialogConfirmClickFn|null}
     */
    _okFn = null;
    /**
     * cancel click function
     * @protected
     * @member {DialogConfirmClickFn|null}
     */
    _cancelFn = null;
    /**
     * Constructor
     * @param {DialogConfirmOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        super(options);
        const buttonType = options.buttonType ?? ButtonClass_1.ButtonClass.primary;
        this._bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        const btnCancel = jQuery('<button type="button" class="btn btn-default" data-bs-dismiss="modal">Cancel</button>').appendTo(this._footer);
        this._btnOk = jQuery(`<button type="button" class="btn ${buttonType}">Ok</button>`).appendTo(this._footer);
        btnCancel.on('click', (event) => {
            if (this._cancelFn) {
                this._cancelFn(event, this);
            }
        });
        this._btnOk.on('click', (event) => {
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
    setMessage(message) {
        this._bodyCard.empty();
        this._bodyCard.append(message);
    }
    /**
     * setClickOk
     * @param {DialogConfirmClickFn} click
     */
    setClickOk(click) {
        this._okFn = click;
    }
    /**
     * setClickCancel
     * @param {DialogConfirmClickFn} click
     */
    setClickCancel(click) {
        this._cancelFn = click;
    }
    /**
     * setButtonOkTitle
     * @param {string} title
     */
    setButtonOkTitle(title) {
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
    static confirm(id, modalType, title, message, clickOk, clickCancel, buttonOkTitle, buttonType = ButtonClass_1.ButtonClass.primary) {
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
exports.DialogConfirm = DialogConfirm;
