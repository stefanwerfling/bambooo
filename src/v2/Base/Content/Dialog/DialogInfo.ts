import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog';
import {ButtonClass} from '../Button/ButtonClass';

/**
 * DialogInfoClickFn
 */
export type DialogInfoClickFn = (event: JQuery.ClickEvent, dialog: DialogInfo) => void;

/**
 * Function type on content
 */
export type DialogInfoOnContent = (dialog: DialogInfo) => Promise<void>;

/**
 * DialogInfo options
 */
export type DialogInfoOptions = ModalDialogOptions & {
    buttonType?: ButtonClass;

    /**
     * message content
     * @member {JQuery|string}
     */
    message?: JQuery|string;

    /**
     * ok click function
     * @member {DialogInfoClickFn}
     */
    clickOk?: DialogInfoClickFn;

    /**
     * ok button title
     * @member {string}
     */
    buttonOkTitle?: string;
};

/**
 * DialogInfo object
 */
export class DialogInfo extends ModalDialog {

    /**
     * Ids of DialogInfo instances currently open — used by {@link info} to
     * avoid stacking multiple identical dialogs when several errors fire at
     * once (e.g. concurrent API calls all failing on a lost session).
     * @private
     * @member {Set<string>}
     */
    private static _openIds: Set<string> = new Set<string>();

    /**
     * Id registered in {@link _openIds} by {@link info}, released again on
     * hidden or on destroy — whichever comes first.
     * @private
     * @member {string|null}
     */
    private _infoId: string|null = null;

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
     * @member {DialogInfoClickFn|null}
     */
    protected _okFn: DialogInfoClickFn|null = null;

    /**
     * Constructor
     * @param {DialogInfoOptions} opt
     */
    public constructor(opt?: DialogInfoOptions) {
        let options: DialogInfoOptions = {};

        if (opt) {
            options = opt;
        }

        super(options);

        const buttonType = options.buttonType ?? ButtonClass.primary;

        this._bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        this._btnOk = jQuery(`<button type="button" class="btn ${buttonType}">Ok</button>`).appendTo(this._footer);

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
     * Return the body card element
     * @returns {JQuery}
     */
    public getBodyCardElement(): JQuery {
        return this._bodyCard;
    }

    /**
     * setClickOk
     * @param {DialogInfoClickFn} click
     */
    public setClickOk(click: DialogInfoClickFn): void {
        this._okFn = click;
    }

    /**
     * setButtonOkTitle
     * @param {string} title
     */
    public setButtonOkTitle(title: string): void {
        this._btnOk.empty().append(title);
    }

    /**
     * Release the {@link info} id. Callers often do `hide(); destroy();` in
     * the ok handler — destroy removes the element before Bootstrap fires
     * `hidden.bs.modal`, so the id would stay blocked and the same info
     * dialog could never open again on this page.
     * @private
     */
    private _releaseInfoId(): void {
        if (this._infoId !== null) {
            DialogInfo._openIds.delete(this._infoId);
            this._infoId = null;
        }
    }

    /**
     * Destroy — also frees the id registered by {@link info}.
     */
    public override destroy(): void {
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
    public static info(
        id: string,
        modalType: ModalDialogType,
        title: string,
        content: JQuery|string|DialogInfoOnContent,
        clickOk?: DialogInfoClickFn,
        buttonOkTitle?: string,
        buttonType: ButtonClass = ButtonClass.primary
    ): void {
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

        modal.setOnHidden(async(): Promise<void> => {
            modal._releaseInfoId();
        });

        modal.setTitle(title);

        if (typeof content === 'function') {
            content(modal).then();
        } else {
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
