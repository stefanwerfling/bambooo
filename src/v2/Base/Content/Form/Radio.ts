import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Radio options
 */
export type RadioOptions = WidgetOptions & {
    radioName: string;
    radioValue: string;
    label?: ComponentContent;
    checked?: boolean;
    readOnly?: boolean;
};

/**
 * Radio object
 */
export class Radio extends Widget implements IReadOnly {

    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _inputRadio: JQuery<HTMLInputElement>;

    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    protected _label: JQuery<HTMLLabelElement>|null = null;

    /**
     * Constructor
     * @param {RadioOptions} opt
     */
    public constructor(opt: RadioOptions) {
        const options: RadioOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['form-check'].concat(options.class);

        super(options);

        this._inputRadio = jQuery<HTMLInputElement>(`<input class="form-check-input" type="radio" name="${
            options.radioName
        }" value="${
            options.radioValue
        }">`).appendTo(this._element);

        if (options.label !== undefined) {
            this.setLabel(options.label);
        }

        this.setChecked(options.checked ?? false);

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    protected _getLabel(): JQuery<HTMLLabelElement> {
        if (this._label === null) {
            this._label = jQuery<HTMLLabelElement>('<label class="form-check-label"/>').appendTo(this._element);
        }

        return this._label;
    }

    /**
     * setLabel
     * @param {string|JQuery} label
     */
    public setLabel(label: ComponentContent): void {
        Component.appendContentTo(this._getLabel().empty(), label);
    }

    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    public getLabelElement(): JQuery<HTMLLabelElement> {
        return this._getLabel();
    }

    /**
     * is box checked
     * @returns {boolean}
     */
    public isChecked(): boolean {
        return this._inputRadio.is(':checked');
    }

    /**
     * Set the box checked or remove checked
     * @param {boolean} checked
     */
    public setChecked(checked: boolean): void {
        this._inputRadio.prop('checked', checked);
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._inputRadio.attr('disabled', 'disabled');
        } else {
            this._inputRadio.removeAttr('disabled');
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._inputRadio.is('[disabled=disabled]');
    }

}
