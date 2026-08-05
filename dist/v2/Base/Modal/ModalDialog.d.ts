import { IReadOnly } from '../../../Core/Interface/IReadOnly.js';
import { ButtonDefault } from '../Content/Button/ButtonDefault';
import { Component, ComponentContent } from '../Component';
import { Widget, WidgetOptions } from '../Widget';
/**
 * ModalDialogType
 */
export declare enum ModalDialogType {
    small = "modal-sm",
    large = "modal-lg",
    xlarge = "modal-xl"
}
/**
 * Modal dialog event
 */
export type ModalDialogEventFn = (dialog: ModalDialog) => Promise<void>;
/**
 * A minimal Bootstrap 5 modal instance interface
 * @protected
 */
type BsModalInstance = {
    show: () => void;
    hide: () => void;
};
/**
 * ModalDialog options
 */
export type ModalDialogOptions = WidgetOptions & {
    modalType?: ModalDialogType;
    backdrop?: boolean;
    title?: ComponentContent;
    target?: Component | JQuery | string;
    /**
     * body content appended into the modal body
     * @member {ComponentContent|ComponentContent[]}
     */
    body?: ComponentContent | ComponentContent[];
    /**
     * footer content appended into the modal footer
     * @member {ComponentContent|ComponentContent[]}
     */
    footer?: ComponentContent | ComponentContent[];
    /**
     * add a close button on the footer
     * @member {{title?: string}}
     */
    buttonClose?: {
        title?: string;
    };
    /**
     * add a save button on the footer
     * @member {{title?: string; showLoading?: boolean}}
     */
    buttonSave?: {
        title?: string;
        showLoading?: boolean;
    };
    /**
     * on close event
     * @member {ModalDialogEventFn}
     */
    onClose?: ModalDialogEventFn;
    /**
     * on save event
     * @member {ModalDialogEventFn}
     */
    onSave?: ModalDialogEventFn;
    /**
     * on hidden event
     * @member {ModalDialogEventFn}
     */
    onHidden?: ModalDialogEventFn;
    /**
     * set the dialog read only
     * @member {boolean}
     */
    readOnly?: boolean;
};
/**
 * ModalDialog object
 */
export declare class ModalDialog extends Widget implements IReadOnly {
    /**
     * inner element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _innerElement: JQuery<HTMLDivElement>;
    /**
     * modal content
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _modalContent: JQuery<HTMLDivElement>;
    /**
     * overlay
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _overlay: JQuery<HTMLDivElement>;
    /**
     * header
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _header: JQuery<HTMLDivElement>;
    /**
     * header title
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _header_title: JQuery<HTMLHeadingElement>;
    /**
     * header button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    protected _header_button: JQuery<HTMLButtonElement>;
    /**
     * body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _body: JQuery<HTMLDivElement>;
    /**
     * footer
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _footer: JQuery<HTMLDivElement>;
    /**
     * Is modal dialog readonly
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * Button close object
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _btnClose: ButtonDefault | null;
    /**
     * Button save object
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _btnSave: ButtonDefault | null;
    /**
     * on close event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onClose: ModalDialogEventFn | null;
    /**
     * on save event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onSave: ModalDialogEventFn | null;
    /**
     * on hidden event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onHidden: ModalDialogEventFn | null;
    /**
     * Constructor
     * @param {ModalDialogOptions} opt
     */
    constructor(opt?: ModalDialogOptions);
    /**
     * Resolve the Bootstrap 5 modal instance (or the legacy jQuery plugin).
     * @protected
     * @returns {BsModalInstance|null}
     */
    protected _getBsModal(): BsModalInstance | null;
    /**
     * Set title
     * @param {string|JQuery} title
     */
    setTitle(title: ComponentContent): void;
    /**
     * Get body
     * @returns {JQuery<HTMLDivElement>}
     */
    getBody(): JQuery<HTMLDivElement>;
    /**
     * Get footer
     * @returns {JQuery<HTMLDivElement>}
     */
    getFooter(): JQuery<HTMLDivElement>;
    /**
     * show
     */
    show(): void;
    /**
     * hide
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden?: ModalDialogEventFn): void;
    /**
     * resetValues
     * override for use
     */
    resetValues(): void;
    /**
     * Return button close
     * @returns {ButtonDefault|null}
     */
    getButtonClose(): ButtonDefault | null;
    /**
     * Add a close button on footer
     * @param {string} title
     * @returns {ButtonDefault}
     */
    addButtonClose(title?: string): ButtonDefault;
    /**
     * Return button save
     * @returns {ButtonDefault|null}
     */
    getButtonSave(): ButtonDefault | null;
    /**
     * Add a save button on footer
     * @param {string} title
     * @param {boolean} showLoading
     * @returns {ButtonDefault}
     */
    addButtonSave(title?: string, showLoading?: boolean): ButtonDefault;
    /**
     * showLoading
     */
    showLoading(): void;
    /**
     * hideLoading
     */
    hideLoading(): void;
    /**
     * Set on close event
     * @param {ModalDialogEventFn|null} onClose
     */
    setOnClose(onClose: ModalDialogEventFn | null): void;
    /**
     * Set on save event
     * @param {ModalDialogEventFn|null} onSave
     */
    setOnSave(onSave: ModalDialogEventFn | null): void;
    /**
     * Set on hidden
     * @param {ModalDialogEventFn|null} onHidden
     */
    setOnHidden(onHidden: ModalDialogEventFn | null): void;
    /**
     * Destroy
     */
    destroy(): void;
    /**
     * Set read only
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * Is read only
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
export {};
