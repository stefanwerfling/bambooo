"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DialogInfo = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
const ButtonClass_1 = require("../Button/ButtonClass");
/**
 * DialogInfo object
 */
class DialogInfo extends ModalDialog_1.ModalDialog {
    /**
     * Ids of DialogInfo instances currently open — used by {@link info} to
     * avoid stacking multiple identical dialogs when several errors fire at
     * once (e.g. concurrent API calls all failing on a lost session).
     * @private
     * @member {Set<string>}
     */
    static _openIds = new Set();
    /**
     * Id registered in {@link _openIds} by {@link info}, released again on
     * hidden or on destroy — whichever comes first.
     * @private
     * @member {string|null}
     */
    _infoId = null;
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
     * @member {DialogInfoClickFn|null}
     */
    _okFn = null;
    /**
     * Constructor
     * @param {DialogInfoOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        super(options);
        const buttonType = options.buttonType ?? ButtonClass_1.ButtonClass.primary;
        this._bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        this._btnOk = jQuery(`<button type="button" class="btn ${buttonType}">Ok</button>`).appendTo(this._footer);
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
     * Return the body card element
     * @returns {JQuery}
     */
    getBodyCardElement() {
        return this._bodyCard;
    }
    /**
     * setClickOk
     * @param {DialogInfoClickFn} click
     */
    setClickOk(click) {
        this._okFn = click;
    }
    /**
     * setButtonOkTitle
     * @param {string} title
     */
    setButtonOkTitle(title) {
        this._btnOk.empty().append(title);
    }
    /**
     * Release the {@link info} id. Callers often do `hide(); destroy();` in
     * the ok handler — destroy removes the element before Bootstrap fires
     * `hidden.bs.modal`, so the id would stay blocked and the same info
     * dialog could never open again on this page.
     * @private
     */
    _releaseInfoId() {
        if (this._infoId !== null) {
            DialogInfo._openIds.delete(this._infoId);
            this._infoId = null;
        }
    }
    /**
     * Destroy — also frees the id registered by {@link info}.
     */
    destroy() {
        this._releaseInfoId();
        super.destroy();
    }
    /**
     * info
     * @param {string} id
     * @param {ModalDialogType} modalType
     * @param {string} title
     * @param {JQuery|string|DialogInfoOnContent} content
     * @param {DialogInfoClickFn} clickOk
     * @param {string} buttonOkTitle
     * @param {ButtonClass} buttonType
     */
    static info(id, modalType, title, content, clickOk, buttonOkTitle, buttonType = ButtonClass_1.ButtonClass.primary) {
        // Don't stack a second dialog with the same id while one is still open.
        if (DialogInfo._openIds.has(id)) {
            return;
        }
        DialogInfo._openIds.add(id);
        const modal = new DialogInfo({
            id: id,
            modalType: modalType,
            buttonType: buttonType
        });
        modal._infoId = id;
        modal.setOnHidden(async () => {
            modal._releaseInfoId();
        });
        modal.setTitle(title);
        if (typeof content === 'function') {
            content(modal).then();
        }
        else {
            modal.setMessage(content);
        }
        if (clickOk) {
            modal.setClickOk(clickOk);
        }
        if (buttonOkTitle) {
            modal.setButtonOkTitle(buttonOkTitle);
        }
        modal.show();
    }
}
exports.DialogInfo = DialogInfo;
