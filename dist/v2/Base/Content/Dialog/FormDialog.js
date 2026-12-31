"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormDialog = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
const FormRenderer_1 = require("../Form/FormRenderer");
const Lang_1 = require("../../../Lang/Lang");
/**
 * FormDialog - a ModalDialog hosting a FormRenderer: `open()` resolves with the values after a successful save
 * (client checks, then the optional `validate`), or with null when the dialog is closed.
 */
class FormDialog extends ModalDialog_1.ModalDialog {
    /**
     * form
     * @protected
     * @member {FormRenderer}
     */
    _form;
    /**
     * extra check
     * @protected
     * @member {FormDialogValidateFn|null}
     */
    _validate = null;
    /**
     * pending open() promise
     * @protected
     * @member {((values: Record<string, unknown>|null) => void)|null}
     */
    _resolve = null;
    /**
     * destroy on close
     * @protected
     * @member {boolean}
     */
    _destroyOnClose = true;
    /**
     * Constructor
     * @param {FormDialogOptions} opt
     */
    constructor(opt) {
        const { fields, values, intro, saveTitle, closeTitle, validate, destroyOnClose, ...modal } = opt;
        super({
            modalType: ModalDialog_1.ModalDialogType.large,
            ...modal,
            buttonClose: { title: closeTitle ?? Lang_1.Lang.t('Cancel') },
            buttonSave: { title: saveTitle ?? Lang_1.Lang.t('Save'), showLoading: true }
        });
        if (intro !== undefined && intro !== '') {
            jQuery('<p class="text-body-secondary" style="white-space: pre-line"/>').text(intro).appendTo(this.getBody());
        }
        this._form = new FormRenderer_1.FormRenderer({ fields: fields, values: values });
        this._form.appendTo(this.getBody());
        this._validate = validate ?? null;
        this._destroyOnClose = destroyOnClose !== false;
        this.setOnSave(async () => this._save());
        this.setOnClose(async () => this._finish(null));
        this.setOnHidden(async () => this._finish(null));
    }
    /**
     * Return the form
     * @returns {FormRenderer}
     */
    getForm() {
        return this._form;
    }
    /**
     * Show the dialog; resolves with the values on save or null on close
     * @returns {Promise<Record<string, unknown>|null>}
     */
    open() {
        this._finish(null);
        return new Promise((resolve) => {
            this._resolve = resolve;
            this.show();
        });
    }
    /**
     * Save: check, then resolve and close
     * @protected
     */
    async _save() {
        if (this._form.validate().length > 0) {
            return;
        }
        const values = this._form.getValues();
        if (this._validate !== null) {
            let errors;
            try {
                errors = await this._validate(values);
            }
            catch (e) {
                errors = [{ key: '', message: e instanceof Error ? e.message : `${e}` }];
            }
            if (errors.length > 0) {
                this._form.setErrors(errors);
                return;
            }
        }
        this._finish(values);
        this.hide();
    }
    /**
     * Resolve the pending open() once
     * @param {Record<string, unknown>|null} values
     * @protected
     */
    _finish(values) {
        const resolve = this._resolve;
        if (resolve === null) {
            return;
        }
        this._resolve = null;
        resolve(values);
        if (this._destroyOnClose) {
            this.destroy();
        }
    }
}
exports.FormDialog = FormDialog;
