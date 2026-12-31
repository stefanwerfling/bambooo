"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModalDialog = exports.ModalDialogType = void 0;
const mobile_detect_1 = __importDefault(require("mobile-detect"));
const Lang_1 = require("../../Lang/Lang");
const ButtonClass_1 = require("../Content/Button/ButtonClass");
const ButtonDefault_1 = require("../Content/Button/ButtonDefault");
const Component_1 = require("../Component");
const Widget_1 = require("../Widget");
/**
 * ModalDialogType
 */
var ModalDialogType;
(function (ModalDialogType) {
    ModalDialogType["small"] = "modal-sm";
    ModalDialogType["large"] = "modal-lg";
    ModalDialogType["xlarge"] = "modal-xl";
})(ModalDialogType || (exports.ModalDialogType = ModalDialogType = {}));
/**
 * ModalDialog object
 */
class ModalDialog extends Widget_1.Widget {
    /**
     * inner element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _innerElement;
    /**
     * modal content
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _modalContent;
    /**
     * overlay
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _overlay;
    /**
     * header
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _header;
    /**
     * header title
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    _header_title;
    /**
     * header button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    _header_button;
    /**
     * body
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _body;
    /**
     * footer
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _footer;
    /**
     * Is modal dialog readonly
     * @protected
     * @member {boolean}
     */
    _readOnly = false;
    /**
     * Button close object
     * @protected
     * @member {ButtonDefault|null}
     */
    _btnClose = null;
    /**
     * Button save object
     * @protected
     * @member {ButtonDefault|null}
     */
    _btnSave = null;
    /**
     * on close event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    _onClose = null;
    /**
     * on save event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    _onSave = null;
    /**
     * on hidden event
     * @protected
     * @member {ModalDialogEventFn|null}
     */
    _onHidden = null;
    /**
     * Constructor
     * @param {ModalDialogOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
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
        this._innerElement = jQuery(`<div class="modal-dialog ${modalType}" />`).appendTo(this._element);
        this._modalContent = jQuery('<div class="modal-content">').appendTo(this._innerElement);
        this._overlay = jQuery('<div class="overlay"><i class="fas fa-2x fa-sync-alt fa-spin"></i></div>').appendTo(this._modalContent);
        this._overlay.hide();
        this._header = jQuery('<div class="modal-header"/>').appendTo(this._modalContent);
        this._header_title = jQuery('<h4 class="modal-title" />').appendTo(this._header);
        // Bootstrap 5 close button
        this._header_button = jQuery('<button type="button" class="btn-close" aria-label="Close"></button>').appendTo(this._header);
        this._header_button.on('click', async () => {
            this.hide();
            if (this._onClose !== null) {
                await this._onClose(this);
            }
        });
        this._body = jQuery('<div class="modal-body" />').appendTo(this._modalContent);
        this._footer = jQuery('<div class="modal-footer justify-content-between">').appendTo(this._modalContent);
        this._element.on('hidden.bs.modal', async () => {
            if (this._onHidden !== null) {
                await this._onHidden(this);
            }
            if (jQuery('.modal.show').length > 0) {
                jQuery('body').addClass('modal-open');
            }
            else {
                jQuery('body').removeClass('modal-open');
            }
        });
        if (typeof mobile_detect_1.default === 'function') {
            const md = new mobile_detect_1.default(window.navigator.userAgent);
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
            Component_1.Component.appendContentTo(this.getBody(), options.body);
        }
        if (options.footer !== undefined) {
            Component_1.Component.appendContentTo(this.getFooter(), options.footer);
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
    _getBsModal() {
        const bs = window.bootstrap;
        if (bs?.Modal) {
            return bs.Modal.getOrCreateInstance(this._element[0]);
        }
        const jqModal = this._element.modal;
        if (typeof jqModal === 'function') {
            return {
                show: () => jqModal.call(this._element, 'show'),
                hide: () => jqModal.call(this._element, 'hide')
            };
        }
        return null;
    }
    /**
     * Set title
     * @param {string|JQuery} title
     */
    setTitle(title) {
        Component_1.Component.appendContentTo(this._header_title.empty(), title);
    }
    /**
     * Get body
     * @returns {JQuery<HTMLDivElement>}
     */
    getBody() {
        return this._body;
    }
    /**
     * Get footer
     * @returns {JQuery<HTMLDivElement>}
     */
    getFooter() {
        return this._footer;
    }
    /**
     * show
     */
    show() {
        // Translate any LangText labels inside the dialog before showing.
        // Dialogs created lazily (after the page's one-time lAll() sweep)
        // would otherwise render their raw i18n keys. Scoped to this
        // dialog's element and idempotent, so eager dialogs are unaffected.
        Lang_1.Lang.i().lAll(this._element);
        this._getBsModal()?.show();
    }
    /**
     * hide
     * @param {ModalDialogEventFn} onHidden
     */
    hide(onHidden) {
        if (onHidden) {
            this.setOnHidden(onHidden);
        }
        this._getBsModal()?.hide();
    }
    /**
     * resetValues
     * override for use
     */
    resetValues() { }
    /**
     * Return button close
     * @returns {ButtonDefault|null}
     */
    getButtonClose() {
        return this._btnClose;
    }
    /**
     * Add a close button on footer
     * @param {string} title
     * @returns {ButtonDefault}
     */
    addButtonClose(title = Lang_1.Lang.t('Close')) {
        this._btnClose = new ButtonDefault_1.ButtonDefault({
            title: title,
            btnClass: ButtonClass_1.ButtonClass.default,
            shape: ''
        });
        this._btnClose.getElement().attr('data-bs-dismiss', 'modal');
        this._btnClose.appendTo(this._footer);
        this._btnClose.setOnClickFn(async () => {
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
    getButtonSave() {
        return this._btnSave;
    }
    /**
     * Add a save button on footer
     * @param {string} title
     * @param {boolean} showLoading
     * @returns {ButtonDefault}
     */
    addButtonSave(title = Lang_1.Lang.t('Save'), showLoading = false) {
        this._btnSave = new ButtonDefault_1.ButtonDefault({
            title: title,
            btnClass: ButtonClass_1.ButtonClass.primary,
            shape: ''
        });
        this._btnSave.appendTo(this._footer);
        this._btnSave.setOnClickFn(async () => {
            if (this._onSave !== null) {
                if (showLoading) {
                    this.showLoading();
                }
                try {
                    await this._onSave(this);
                }
                catch (e) {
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
    showLoading() {
        this._overlay.show();
    }
    /**
     * hideLoading
     */
    hideLoading() {
        this._overlay.hide();
    }
    /**
     * Set on close event
     * @param {ModalDialogEventFn|null} onClose
     */
    setOnClose(onClose) {
        this._onClose = onClose;
    }
    /**
     * Set on save event
     * @param {ModalDialogEventFn|null} onSave
     */
    setOnSave(onSave) {
        this._onSave = onSave;
    }
    /**
     * Set on hidden
     * @param {ModalDialogEventFn|null} onHidden
     */
    setOnHidden(onHidden) {
        this._onHidden = onHidden;
    }
    /**
     * Destroy
     */
    destroy() {
        this.resetValues();
        const removeIfNoOtherModal = () => {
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
        }
        else {
            removeIfNoOtherModal();
        }
    }
    /**
     * Set read only
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this._readOnly = readonly;
        if (this._btnSave) {
            this._btnSave.setDisabled(readonly);
        }
    }
    /**
     * Is read only
     * @returns {boolean}
     */
    isReadOnly() {
        return this._readOnly;
    }
}
exports.ModalDialog = ModalDialog;
