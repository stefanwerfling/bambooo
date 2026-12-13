import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * SelectOption
 */
export type SelectOption = {
    key: string;
    value: string;
    style?: string;
};

/**
 * SelectChangeFn
 */
export type SelectChangeFn = (value: string) => void;

/**
 * Select options
 */
export type SelectOptions = WidgetOptions & {
    values?: SelectOption[];
    change?: SelectChangeFn;
    selectedValue?: string;
    readOnly?: boolean;
};

/**
 * Select object
 */
export class Select extends Widget implements IReadOnly {

    /**
     * selected value
     * @protected
     * @member {string}
     */
    protected _selectedValue: string = '';

    /**
     * Constructor
     * @param {SelectOptions} opt
     */
    public constructor(opt?: SelectOptions) {
        let options: SelectOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLSelectElement>('<select/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['form-select'].concat(options.class);

        super(options);

        // set empty function
        this.setChangeFn(options.change ?? ((): void => {}));

        if (options.values !== undefined) {
            this.setValues(options.values);
        }

        if (options.selectedValue !== undefined) {
            this.setSelectedValue(options.selectedValue);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * setValues
     * @param {SelectOption[]} options
     */
    public setValues(options: SelectOption[]): void {
        for (const aoption of options) {
            this.addValue(aoption);
        }
    }

    /**
     * addValue
     * @param {SelectOption} option
     */
    public addValue(option: SelectOption): void {
        let style = '';

        if (option.style) {
            style = `style="${UtilHtml.escape(option.style)}"`;
        }

        jQuery(`<option ${style} value="${UtilHtml.escape(option.key)}">${UtilHtml.escape(option.value)}</option>`).appendTo(this._element);
    }

    /**
     * Return true when an option has the key
     * @param {string} key
     * @returns {boolean}
     */
    public hasValue(key: string): boolean {
        let result = false;

        this._element.find('option').each((_index: number, element: HTMLElement): void => {
            if (jQuery(element).val() === key) {
                result = true;
            }
        });

        return result;
    }

    /**
     * clearValues
     */
    public clearValues(): void {
        this._element.empty();
    }

    /**
     * setChangeFn
     * @param {SelectChangeFn} onChangeFn
     */
    public setChangeFn(onChangeFn: SelectChangeFn): void {
        this._element.off('change').on('change', (): void => {
            this._selectedValue = this._element.val() as string;
            onChangeFn(this._selectedValue);
        });
    }

    /**
     * setSelectedValue
     * @param {string} value
     */
    public setSelectedValue(value: string): void {
        this._selectedValue = value;
        this._element.val(value).trigger('change');
    }

    /**
     * getSelectedValue
     * @returns {string}
     */
    public getSelectedValue(): string {
        return this._selectedValue;
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._element.attr('disabled', 'disabled');
        } else {
            this._element.removeAttr('disabled');
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._element.is('[disabled=disabled]');
    }

}
