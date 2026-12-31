import MobileDetect from 'mobile-detect';
import {IReadOnly} from '../../../Core/Interface/IReadOnly.js';
import {Lang} from '../../Lang/Lang';
import {ButtonClass} from '../Content/Button/ButtonClass';
import {ButtonDefault} from '../Content/Button/ButtonDefault';
import {Component, ComponentContent} from '../Component';
import {Widget, WidgetOptions} from '../Widget';

/**
 * ModalDialogType
 */
export enum ModalDialogType {
    small = 'modal-sm',
    large = 'modal-lg',
    xlarge = 'modal-xl'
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
    target?: Component|JQuery|string;

    /**
     * body content appended into the modal body
     * @member {ComponentContent|ComponentContent[]}
     */
    body?: ComponentContent|ComponentContent[];

    /**
     * footer content appended into the modal footer
     * @member {ComponentContent|ComponentContent[]}
     */
    footer?: ComponentContent|ComponentContent[];

    /**
     * add a close button on the footer
     * @member {{title?: string}}
     */
    buttonClose?: {title?: string};

    /**
     * add a save button on the footer
     * @member {{title?: string; showLoading?: boolean}}
     */
    buttonSave?: {title?: string; showLoading?: boolean};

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
export class ModalDialog extends Widget implements IReadOnly {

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
    protected _readOnly: boolean = false;

    /**
     * Button close object
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _btnClose: ButtonDefault|null = null;

    /**
     * Button save object
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _btnSave: ButtonDefault|null = null;

    /**
     * on close event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onClose: ModalDialogEventFn|null = null;

    /**
     * on save event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onSave: ModalDialogEventFn|null = null;

    /**
     * on hidden event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    protected _onHidden: ModalDialogEventFn|null = null;

    /**
     * Constructor
     * @param {ModalDialogOptions} opt
     */
    public constructor(opt?: ModalDialogOptions) {
        let options: ModalDialogOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['modal', 'fade'].concat(options.class);

        super(options);

        const modalType = options.modalType ?? ModalDialogType.large;

        if (options.backdrop ?? true) {
            this._element.attr('data-bs-backdrop', 'static');
            this._element.attr('data-bs-keyboard', 'false');
        }

        this._innerElement = jQuery<HTMLDivElement>(`<div class="modal-dialog ${modalType}" />`).appendTo(this._element);
        this._modalContent = jQuery<HTMLDivElement>('<div class="modal-content">').appendTo(this._innerElement);
        this._overlay = jQuery<HTMLDivElement>('<div class="overlay"><i class="fas fa-2x fa-sync-alt fa-spin"></i></div>').appendTo(this._modalContent);
        this._overlay.hide();

        this._header = jQuery<HTMLDivElement>('<div class="modal-header"/>').appendTo(this._modalContent);
        this._header_title = jQuery<HTMLHeadingElement>('<h4 class="modal-title" />').appendTo(this._header);
        // Bootstrap 5 close button
        this._header_button = jQuery<HTMLButtonElement>('<button type="button" class="btn-close" aria-label="Close"></button>').appendTo(this._header);

        this._header_button.on('click', async(): Promise<void> => {
            this.hide();

            if (this._onClose !== null) {
                await this._onClose(this);
            }
        });

        this._body = jQuery<HTMLDivElement>('<div class="modal-body" />').appendTo(this._modalContent);
        this._footer = jQuery<HTMLDivElement>('<div class="modal-footer justify-content-between">').appendTo(this._modalContent);

        this._element.on('hidden.bs.modal', async(): Promise<void> => {
            if (this._onHidden !== null) {
                await this._onHidden(this);
            }

            if (jQuery('.modal.show').length > 0) {
                jQuery('body').addClass('modal-open');
            } else {
                jQuery('body').removeClass('modal-open');
            }
        });

        if (typeof MobileDetect === 'function') {
            const md = new MobileDetect(window.navigator.userAgent);

            if (md.mobile()) {
                this._innerElement.css({
                    'max-width': '100%',
                    'margin': '15px'
                });
            }
        }

        if (options.title !== undefined) {
            this.setTitle(options.title);
        }

        if (options.body !== undefined) {
            Component.appendContentTo(this.getBody(), options.body);
        }

        if (options.footer !== undefined) {
            Component.appendContentTo(this.getFooter(), options.footer);
        }

        if (options.buttonClose !== undefined) {
            this.addButtonClose(options.buttonClose.title);
        }

        if (options.buttonSave !== undefined) {
            this.addButtonSave(options.buttonSave.title, options.buttonSave.showLoading);
        }

        if (options.onClose !== undefined) {
            this.setOnClose(options.onClose);
        }

        if (options.onSave !== undefined) {
            this.setOnSave(options.onSave);
        }

        if (options.onHidden !== undefined) {
            this.setOnHidden(options.onHidden);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }

        this.appendTo(options.target ?? 'body');
    }

    /**
     * Resolve the Bootstrap 5 modal instance (or the legacy jQuery plugin).
     * @protected
     * @returns {BsModalInstance|null}
     */
    protected _getBsModal(): BsModalInstance|null {
        const bs = (window as unknown as {bootstrap?: {Modal?: {getOrCreateInstance: (el: HTMLElement) => BsModalInstance}}}).bootstrap;

        if (bs?.Modal) {
            return bs.Modal.getOrCreateInstance(this._element[0]);
        }

        const jqModal = (this._element as unknown as {modal?: (action: string) => void}).modal;

        if (typeof jqModal === 'function') {
            return {
                show: (): void => jqModal.call(this._element, 'show'),
                hide: (): void => jqModal.call(this._element, 'hide')
            };
        }

        return null;
    }

    /**
     * Set title
     * @param {string|JQuery} title
     */
    public setTitle(title: ComponentContent): void {
        Component.appendContentTo(this._header_title.empty(), title);
    }

    /**
     * Get body
     * @returns {JQuery<HTMLDivElement>}
     */
    public getBody(): JQuery<HTMLDivElement> {
        return this._body;
    }

    /**
     * Get footer
     * @returns {JQuery<HTMLDivElement>}
     */
    public getFooter(): JQuery<HTMLDivElement> {
        return this._footer;
    }

    /**
     * show
     */
    public show(): void {
        // Translate any LangText labels inside the dialog before showing.
        // Dialogs created lazily (after the page's one-time lAll() sweep)
        // would otherwise render their raw i18n keys. Scoped to this
        // dialog's element and idempotent, so eager dialogs are unaffected.
        Lang.i().lAll(this._element);
        this._getBsModal()?.show();
    }

    /**
     * hide
     * @param {ModalDialogEventFn} onHidden
     */
    public hide(onHidden?: ModalDialogEventFn): void {
        if (onHidden) {
            this.setOnHidden(onHidden);
        }

        this._getBsModal()?.hide();
    }

    /**
     * resetValues
     * override for use
     */
    public resetValues(): void {}

    /**
     * Return button close
     * @returns {ButtonDefault|null}
     */
    public getButtonClose(): ButtonDefault|null {
        return this._btnClose;
    }

    /**
     * Add a close button on footer
     * @param {string} title
     * @returns {ButtonDefault}
     */
    public addButtonClose(title: string = Lang.t('Close')): ButtonDefault {
        this._btnClose = new ButtonDefault({
            title: title,
            btnClass: ButtonClass.default,
            shape: ''
        });

        this._btnClose.getElement().attr('data-bs-dismiss', 'modal');
        this._btnClose.appendTo(this._footer);

        this._btnClose.setOnClickFn(async(): Promise<void> => {
            this.hide();

            if (this._onClose !== null) {
                await this._onClose(this);
            }
        });

        return this._btnClose;
    }

    /**
     * Return button save
     * @returns {ButtonDefault|null}
     */
    public getButtonSave(): ButtonDefault|null {
        return this._btnSave;
    }

    /**
     * Add a save button on footer
     * @param {string} title
     * @param {boolean} showLoading
     * @returns {ButtonDefault}
     */
    public addButtonSave(title: string = Lang.t('Save'), showLoading: boolean = false): ButtonDefault {
        this._btnSave = new ButtonDefault({
            title: title,
            btnClass: ButtonClass.primary,
            shape: ''
        });

        this._btnSave.appendTo(this._footer);

        this._btnSave.setOnClickFn(async(): Promise<void> => {
            if (this._onSave !== null) {
                if (showLoading) {
                    this.showLoading();
                }

                try {
                    await this._onSave(this);
                } catch (e) {
                    console.error(e);
                }

                if (showLoading) {
                    this.hideLoading();
                }
            }
        });

        return this._btnSave;
    }

    /**
     * showLoading
     */
    public showLoading(): void {
        this._overlay.show();
    }

    /**
     * hideLoading
     */
    public hideLoading(): void {
        this._overlay.hide();
    }

    /**
     * Set on close event
     * @param {ModalDialogEventFn|null} onClose
     */
    public setOnClose(onClose: ModalDialogEventFn|null): void {
        this._onClose = onClose;
    }

    /**
     * Set on save event
     * @param {ModalDialogEventFn|null} onSave
     */
    public setOnSave(onSave: ModalDialogEventFn|null): void {
        this._onSave = onSave;
    }

    /**
     * Set on hidden
     * @param {ModalDialogEventFn|null} onHidden
     */
    public setOnHidden(onHidden: ModalDialogEventFn|null): void {
        this._onHidden = onHidden;
    }

    /**
     * Destroy
     */
    public destroy(): void {
        this.resetValues();

        const removeIfNoOtherModal = (): void => {
            if (jQuery('.modal.show').length === 0) {
                jQuery('.modal-backdrop').last().remove();
                jQuery('body')
                    .removeClass('modal-open')
                    .css('padding-right', '');
            }

            this._element.remove();
        };

        if (this._element.hasClass('show')) {
            this._element.one('hidden.bs.modal', removeIfNoOtherModal);
            this._getBsModal()?.hide();
        } else {
            removeIfNoOtherModal();
        }
    }

    /**
     * Set read only
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this._readOnly = readonly;

        if (this._btnSave) {
            this._btnSave.setDisabled(readonly);
        }
    }

    /**
     * Is read only
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._readOnly;
    }

}
