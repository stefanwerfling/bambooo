import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * FormGroup options
 */
export type FormGroupOptions = WidgetOptions & {
    label?: ComponentContent;
    required?: boolean;
    help?: string;
};

/**
 * FormGroup object
 */
export class FormGroup extends Widget {

    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    protected _label: JQuery<HTMLLabelElement>|null = null;

    /**
     * required marker
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _required: JQuery<HTMLSpanElement>|null = null;

    /**
     * help text
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _help: JQuery<HTMLDivElement>|null = null;

    /**
     * error message
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _error: JQuery<HTMLDivElement>|null = null;

    /**
     * Constructor
     * @param {FormGroupOptions} opt
     */
    public constructor(opt?: FormGroupOptions) {
        let options: FormGroupOptions = {};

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

        // Bootstrap 5 removed the `.form-group` bottom margin, so add `mb-3`
        // to keep vertical breathing room between form rows.
        options.class = ['form-group', 'mb-3'].concat(options.class);

        super(options);

        if (options.label !== undefined) {
            this.setLabel(options.label);
        }

        if (options.required !== undefined) {
            this.setRequired(options.required);
        }

        if (options.help !== undefined) {
            this.setHelp(options.help);
        }
    }

    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    protected _getLabel(): JQuery<HTMLLabelElement> {
        if (this._label === null) {
            this._label = jQuery<HTMLLabelElement>('<label class="form-label"/>').prependTo(this._element);
        }

        return this._label;
    }

    /**
     * setLabel
     * @param {string|JQuery} label
     */
    public setLabel(label: ComponentContent): void {
        Component.appendContentTo(this._getLabel().empty(), label);

        if (this._required !== null) {
            this._required.appendTo(this._getLabel());
        }
    }

    /**
     * Show or hide the required marker (*) behind the label
     * @param {boolean} required
     */
    public setRequired(required: boolean): void {
        if (required) {
            if (this._required === null) {
                this._required = jQuery<HTMLSpanElement>('<span class="text-danger ms-1" aria-hidden="true"/>').text('*');
            }

            this._required.appendTo(this._getLabel());
        } else if (this._required !== null) {
            this._required.remove();
            this._required = null;
        }
    }

    /**
     * Is the required marker shown
     * @returns {boolean}
     */
    public isRequired(): boolean {
        return this._required !== null;
    }

    /**
     * Set a help text below the control (empty string removes it)
     * @param {string} help
     */
    public setHelp(help: string): void {
        if (help === '') {
            this._help?.remove();
            this._help = null;
            return;
        }

        if (this._help === null) {
            this._help = jQuery<HTMLDivElement>('<div class="form-text"/>');
        }

        this._help.text(help).appendTo(this._element);
    }

    /**
     * Return the form controls of the group
     * @protected
     * @returns {JQuery}
     */
    protected _getControls(): JQuery {
        return this._element.find('.form-control, .form-select, .form-check-input, select');
    }

    /**
     * Mark the group invalid and show the message (text, not HTML)
     * @param {string} message
     */
    public setError(message: string): void {
        this._getControls().addClass('is-invalid').attr('aria-invalid', 'true');

        if (this._error === null) {
            this._error = jQuery<HTMLDivElement>('<div class="invalid-feedback d-block"/>');
        }

        this._error.text(message).appendTo(this._element);
    }

    /**
     * Return the shown error message or null
     * @returns {string|null}
     */
    public getError(): string|null {
        return this._error === null ? null : this._error.text();
    }

    /**
     * Remove the error mark and message
     */
    public clearError(): void {
        this._getControls().removeClass('is-invalid').removeAttr('aria-invalid');
        this._error?.remove();
        this._error = null;
    }

    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    public getLabelElement(): JQuery<HTMLLabelElement> {
        return this._getLabel();
    }

    /**
     * Clear the elements from the group
     */
    public clear(): void {
        if (this._label !== null) {
            this._label.detach();
        }

        this._element.empty();

        if (this._label !== null) {
            this._label.prependTo(this._element);
        }
    }

}
