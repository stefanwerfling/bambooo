import {ModalDialog, ModalDialogOptions, ModalDialogType} from '../../Modal/ModalDialog';
import {FormFieldError, FormFieldSpec, FormRenderer} from '../Form/FormRenderer';
import {Lang} from '../../../Lang/Lang';

/**
 * Extra check on save, e.g. by the server; errors keep the dialog open
 */
export type FormDialogValidateFn = (values: Record<string, unknown>) => FormFieldError[]|Promise<FormFieldError[]>;

/**
 * FormDialog options
 */
export type FormDialogOptions = Omit<ModalDialogOptions, 'body'|'buttonClose'|'buttonSave'|'onClose'|'onSave'|'onHidden'> & {
    fields: FormFieldSpec[];
    values?: Record<string, unknown>;

    /**
     * text above the form (plain text)
     */
    intro?: string;
    saveTitle?: string;
    closeTitle?: string;
    validate?: FormDialogValidateFn;

    /**
     * remove the dialog from the DOM when it closes, default true
     */
    destroyOnClose?: boolean;
};

/**
 * FormDialog - a ModalDialog hosting a FormRenderer: `open()` resolves with the values after a successful save
 * (client checks, then the optional `validate`), or with null when the dialog is closed.
 */
export class FormDialog extends ModalDialog {

    /**
     * form
     * @protected
     * @member {FormRenderer}
     */
    protected _form: FormRenderer;

    /**
     * extra check
     * @protected
     * @member {FormDialogValidateFn|null}
     */
    protected _validate: FormDialogValidateFn|null = null;

    /**
     * pending open() promise
     * @protected
     * @member {((values: Record<string, unknown>|null) => void)|null}
     */
    protected _resolve: ((values: Record<string, unknown>|null) => void)|null = null;

    /**
     * destroy on close
     * @protected
     * @member {boolean}
     */
    protected _destroyOnClose: boolean = true;

    /**
     * Constructor
     * @param {FormDialogOptions} opt
     */
    public constructor(opt: FormDialogOptions) {
        const {fields, values, intro, saveTitle, closeTitle, validate, destroyOnClose, ...modal} = opt;

        super({
            modalType: ModalDialogType.large,
            ...modal,
            buttonClose: {title: closeTitle ?? Lang.t('Cancel')},
            buttonSave: {title: saveTitle ?? Lang.t('Save'), showLoading: true}
        });

        if (intro !== undefined && intro !== '') {
            jQuery('<p class="text-body-secondary" style="white-space: pre-line"/>').text(intro).appendTo(this.getBody());
        }

        this._form = new FormRenderer({fields: fields, values: values});
        this._form.appendTo(this.getBody());
        this._validate = validate ?? null;
        this._destroyOnClose = destroyOnClose !== false;

        this.setOnSave(async(): Promise<void> => this._save());
        this.setOnClose(async(): Promise<void> => this._finish(null));
        this.setOnHidden(async(): Promise<void> => this._finish(null));
    }

    /**
     * Return the form
     * @returns {FormRenderer}
     */
    public getForm(): FormRenderer {
        return this._form;
    }

    /**
     * Show the dialog; resolves with the values on save or null on close
     * @returns {Promise<Record<string, unknown>|null>}
     */
    public open(): Promise<Record<string, unknown>|null> {
        this._finish(null);

        return new Promise<Record<string, unknown>|null>((resolve): void => {
            this._resolve = resolve;
            this.show();
        });
    }

    /**
     * Save: check, then resolve and close
     * @protected
     */
    protected async _save(): Promise<void> {
        if (this._form.validate().length > 0) {
            return;
        }

        const values = this._form.getValues();

        if (this._validate !== null) {
            let errors: FormFieldError[];

            try {
                errors = await this._validate(values);
            } catch (e) {
                errors = [{key: '', message: e instanceof Error ? e.message : `${e}`}];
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
    protected _finish(values: Record<string, unknown>|null): void {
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
