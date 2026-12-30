import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog';
import { FormFieldError, FormFieldSpec, FormRenderer } from '../Form/FormRenderer';
/**
 * Extra check on save, e.g. by the server; errors keep the dialog open
 */
export type FormDialogValidateFn = (values: Record<string, unknown>) => FormFieldError[] | Promise<FormFieldError[]>;
/**
 * FormDialog options
 */
export type FormDialogOptions = Omit<ModalDialogOptions, 'body' | 'buttonClose' | 'buttonSave' | 'onClose' | 'onSave' | 'onHidden'> & {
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
export declare class FormDialog extends ModalDialog {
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
    protected _validate: FormDialogValidateFn | null;
    /**
     * pending open() promise
     * @protected
     * @member {((values: Record<string, unknown>|null) => void)|null}
     */
    protected _resolve: ((values: Record<string, unknown> | null) => void) | null;
    /**
     * destroy on close
     * @protected
     * @member {boolean}
     */
    protected _destroyOnClose: boolean;
    /**
     * Constructor
     * @param {FormDialogOptions} opt
     */
    constructor(opt: FormDialogOptions);
    /**
     * Return the form
     * @returns {FormRenderer}
     */
    getForm(): FormRenderer;
    /**
     * Show the dialog; resolves with the values on save or null on close
     * @returns {Promise<Record<string, unknown>|null>}
     */
    open(): Promise<Record<string, unknown> | null>;
    /**
     * Save: check, then resolve and close
     * @protected
     */
    protected _save(): Promise<void>;
    /**
     * Resolve the pending open() once
     * @param {Record<string, unknown>|null} values
     * @protected
     */
    protected _finish(values: Record<string, unknown> | null): void;
}
