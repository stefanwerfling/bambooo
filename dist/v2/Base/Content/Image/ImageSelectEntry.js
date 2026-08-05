"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageSelectEntry = void 0;
const Component_js_1 = require("../../Component.js");
const Widget_js_1 = require("../../Widget.js");
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const DialogConfirm_js_1 = require("../Dialog/DialogConfirm.js");
const ContextMenu_js_1 = require("../ContextMenu/ContextMenu.js");
/**
 * ImageSelectEntry — a single image slot (`<li>`) inside an {@link ImageSelect}.
 * Empty shows an add-icon and opens the picker on click; filled shows the
 * thumbnail with a context menu (view fullscreen / delete). Generalized from
 * kavula's ImageSelectEntry.
 */
class ImageSelectEntry extends Widget_js_1.Widget {
    /**
     * owning list
     * @protected
     * @member {ImageSelect}
     */
    _parent;
    /**
     * slot description
     * @protected
     * @member {ImageSelectEntryDescription}
     */
    _description;
    /**
     * image span
     * @protected
     * @member {JQuery}
     */
    _imageSpan;
    /**
     * info div
     * @protected
     * @member {JQuery}
     */
    _infoDiv;
    /**
     * context menu
     * @protected
     * @member {ContextMenu}
     */
    _contextMenu;
    /**
     * Constructor
     * @param {ImageSelect} parent
     * @param {ImageSelectEntryDescription} description
     */
    constructor(parent, description) {
        super({ element: jQuery('<li></li>') });
        this._parent = parent;
        this._description = description;
        this._element.css({
            'border': '1px solid #e3e6ea',
            'margin-bottom': '8px',
            'margin-right': '8px',
            'width': '140px',
            'cursor': 'pointer',
            'border-radius': '6px',
            'overflow': 'hidden',
            'flex-shrink': '0',
            'box-shadow': '0 1px 2px rgba(0, 0, 0, 0.04)',
            'transition': 'border-color 120ms ease, box-shadow 120ms ease'
        });
        this._element.on('mouseover', () => {
            this._element.css({
                'border-color': '#3788d8',
                'box-shadow': '0 2px 6px rgba(55, 136, 216, 0.18)'
            });
        });
        this._element.on('mouseout', () => {
            this._element.css({
                'border-color': '#e3e6ea',
                'box-shadow': '0 1px 2px rgba(0, 0, 0, 0.04)'
            });
        });
        this._element.on('click', (e) => {
            if (this.getValue() === '') {
                this._parent.requestImage(this);
            }
            else {
                e.preventDefault();
                this._openContextMenu(e);
            }
        });
        this._imageSpan = jQuery('<span></span>').appendTo(this._element);
        this._imageSpan.css({
            'color': '#8a93a0',
            'font-size': '38px',
            'height': '90px',
            'text-align': 'center',
            'display': 'flex',
            'align-items': 'center',
            'justify-content': 'center',
            'overflow': 'hidden'
        });
        this._infoDiv = jQuery('<div></div>').appendTo(this._element);
        this._infoDiv.css({
            'background-color': '#f8f9fa',
            'padding': '6px 8px',
            'display': 'block',
            'text-align': 'center'
        });
        const spanInfo = jQuery('<span></span>').appendTo(this._infoDiv);
        spanInfo.css({
            'color': '#495057',
            'font-size': '12px',
            'font-weight': '600',
            'text-decoration': 'none'
        });
        Component_js_1.Component.appendContentTo(spanInfo, description.description);
        this._contextMenu = new ContextMenu_js_1.ContextMenu({ target: this._element });
        this.setValue(this.getValue());
    }
    /**
     * Open the context menu (view / delete) at the pointer.
     * @param {JQuery.ClickEvent} e
     * @protected
     */
    _openContextMenu(e) {
        const labels = this._parent.getLabels();
        this._contextMenu.clear();
        this._contextMenu
            .addItem({
            label: labels.viewLabel,
            icon: 'fas fa-search-plus',
            onClick: () => this._openFullscreen()
        })
            .addItem({
            label: labels.deleteLabel,
            icon: 'fas fa-trash',
            onClick: () => this._confirmDelete()
        });
        this._contextMenu.showAt(e.clientX, e.clientY);
    }
    /**
     * Confirm + perform deletion.
     * @protected
     */
    _confirmDelete() {
        const labels = this._parent.getLabels();
        DialogConfirm_js_1.DialogConfirm.confirm(`imageSelectDelete_${this._description.name}`, ModalDialog_js_1.ModalDialogType.large, labels.deleteTitle, labels.deleteConfirm, async (_event, dialog) => {
            const handler = this._parent.getOnDelete();
            if (handler) {
                await handler(this);
            }
            dialog.hide();
            this.setValue('');
        }, undefined, labels.deleteButton, ButtonClass_js_1.ButtonClass.danger);
    }
    /**
     * Show the image in a click-to-dismiss fullscreen overlay.
     * @protected
     */
    _openFullscreen() {
        const overlay = jQuery('<div class="image-fullscreen-overlay"><img alt=""/></div>');
        overlay.css({
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            'align-items': 'center',
            'justify-content': 'center',
            'z-index': 10000
        });
        overlay.find('img')
            .attr('src', this._parent.getImageUrl()(this.getValue()))
            .css({
            'max-width': '90%',
            'max-height': '90%'
        });
        overlay.on('click', () => {
            overlay.remove();
        });
        jQuery('body').append(overlay);
    }
    /**
     * The slot name.
     * @returns {string}
     */
    getName() {
        return this._description.name;
    }
    /**
     * Set the slot value (empty = add-icon, else thumbnail).
     * @param {string} value
     */
    setValue(value) {
        this._description.value = value;
        const span = this._imageSpan.empty();
        if (value === '') {
            jQuery('<i class="fas fa-edit"></i>').appendTo(span);
            return;
        }
        const img = jQuery('<img alt="">')
            .attr('src', this._parent.getImageUrl()(value))
            .css({
            'max-width': '100%',
            'max-height': '90px',
            'object-fit': 'contain',
            'display': 'block'
        })
            .on('error', () => {
            img.remove();
            const errWrapper = jQuery('<div></div>')
                .css({
                'display': 'flex',
                'flex-direction': 'column',
                'align-items': 'center',
                'justify-content': 'center'
            })
                .appendTo(span);
            jQuery('<i class="fa fa-exclamation-triangle text-danger"></i>')
                .css({ 'font-size': '48px', 'margin-bottom': '6px' })
                .appendTo(errWrapper);
            jQuery(`<small>${this._parent.getLabels().loadError}</small>`)
                .css({ 'color': '#a00', 'font-size': '12px', 'text-align': 'center', 'word-wrap': 'break-word' })
                .appendTo(errWrapper);
        });
        img.appendTo(span);
    }
    /**
     * The slot value.
     * @returns {string}
     */
    getValue() {
        return this._description.value ?? '';
    }
    /**
     * Tear down the slot's context menu.
     */
    destroy() {
        this._contextMenu.destroy();
    }
}
exports.ImageSelectEntry = ImageSelectEntry;
