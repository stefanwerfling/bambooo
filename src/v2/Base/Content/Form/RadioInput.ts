import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * RadioInputClickFn
 */
export type RadioInputClickFn = () => void;

/**
 * RadioInput options
 */
export type RadioInputOptions = WidgetOptions & {
    radioName: string;
    radioValue: string;
    nameInput: string;
    inputValue?: string;
    checked?: boolean;
    clickRadio?: RadioInputClickFn;
    readOnly?: boolean;
};

/**
 * RadioInput object
 */
export class RadioInput extends Widget implements IReadOnly {

    /**
     * input radio
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _inputRadio: JQuery<HTMLInputElement>;

    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;

    /**
     * Constructor
     * @param {RadioInputOptions} opt
     */
    public constructor(opt: RadioInputOptions) {
        const options: RadioInputOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div class="input-group" />');

        super(options);

        const checked = options.checked ?? false;
        const inputValue = options.inputValue ?? '';

        // Bootstrap 5 dropped .input-group-prepend; children go directly in .input-group.
        const spanInputGroup = jQuery<HTMLSpanElement>('<span class="input-group-text" />').appendTo(this._element);

        this._inputRadio = jQuery<HTMLInputElement>(`<input type="radio" name="${
            options.radioName
        }" value="${
            options.radioValue
        }" ${checked ? 'checked="checked"' : ''}>`).appendTo(spanInputGroup);

        this._input = jQuery<HTMLInputElement>(`<input type="text" class="form-control" name="${
            options.nameInput
        }" value="${inputValue}">`).appendTo(this._element);

        if (options.clickRadio !== undefined) {
            this.setOnClickFnRadio(options.clickRadio);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Set input value
     * @param {string} value
     */
    public setInputValue(value: string): void {
        this._input.val(value);
    }

    /**
     * Return the input value
     * @returns {string}
     */
    public getInputValue(): string {
        return this._input.val() as string;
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
     * Set input read only
     * @param {boolean} readonly
     */
    public setInputReadOnly(readonly: boolean): void {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        } else {
            this._input.removeAttr('disabled');
        }
    }

    /**
     * Is input read only
     * @returns {boolean}
     */
    public isInputReadOnly(): boolean {
        return this._input.is('[disabled=disabled]');
    }

    /**
     * Set the onclick function for the radio input
     * @param {RadioInputClickFn} fn
     */
    public setOnClickFnRadio(fn: RadioInputClickFn): void {
        this._inputRadio.off('click').on('click', (): void => {
            fn();
        });
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this.setInputReadOnly(readonly);
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this.isInputReadOnly();
    }

}
