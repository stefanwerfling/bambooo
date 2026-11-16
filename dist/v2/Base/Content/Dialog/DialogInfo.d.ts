import { ModalDialog, ModalDialogOptions, ModalDialogType } from '../../Modal/ModalDialog';
import { ButtonClass } from '../Button/ButtonClass';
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
    message?: JQuery | string;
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
export declare class DialogInfo extends ModalDialog {
    /**
     * Ids of DialogInfo instances currently open — used by {@link info} to
     * avoid stacking multiple identical dialogs when several errors fire at
     * once (e.g. concurrent API calls all failing on a lost session).
     * @private
     * @member {Set<string>}
     */
    private static _openIds;
    /**
     * Id registered in {@link _openIds} by {@link info}, released again on
     * hidden or on destroy — whichever comes first.
     * @private
     * @member {string|null}
     */
    private _infoId;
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
    protected _okFn: DialogInfoClickFn | null;
    /**
     * Constructor
     * @param {DialogInfoOptions} opt
     */
    constructor(opt?: DialogInfoOptions);
    /**
     * setMessage
     * @param {JQuery|string} message
     */
    setMessage(message: JQuery | string): void;
    /**
     * Return the body card element
     * @returns {JQuery}
     */
    getBodyCardElement(): JQuery;
    /**
     * setClickOk
     * @param {DialogInfoClickFn} click
     */
    setClickOk(click: DialogInfoClickFn): void;
    /**
     * setButtonOkTitle
     * @param {string} title
     */
    setButtonOkTitle(title: string): void;
    /**
     * Release the {@link info} id. Callers often do `hide(); destroy();` in
     * the ok handler — destroy removes the element before Bootstrap fires
     * `hidden.bs.modal`, so the id would stay blocked and the same info
     * dialog could never open again on this page.
     * @private
     */
    private _releaseInfoId;
    /**
     * Destroy — also frees the id registered by {@link info}.
     */
    destroy(): void;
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
    static info(id: string, modalType: ModalDialogType, title: string, content: JQuery | string | DialogInfoOnContent, clickOk?: DialogInfoClickFn, buttonOkTitle?: string, buttonType?: ButtonClass): void;
}
