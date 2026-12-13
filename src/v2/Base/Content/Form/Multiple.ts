import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {SelectOption} from './Select';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * Multiple options
 */
export type MultipleOptions = WidgetOptions & {
    limit?: number;
    values?: SelectOption[];
    value?: string[];
    readOnly?: boolean;
};

/**
 * Multiple (select2 multi-select wrapper)
 */
export class Multiple extends Widget implements IReadOnly {

    /**
     * Limit
     * @protected
     * @member {number}
     */
    protected _limit: number = 0;

    /**
     * Constructor
     * @param {MultipleOptions} opt
     */
    public constructor(opt?: MultipleOptions) {
        let options: MultipleOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLSelectElement>('<select class="select2bs4" multiple="multiple" data-placeholder="Select a State" style="width: 100%;" />');

        super(options);

        if (options.limit !== undefined) {
            this.setLimit(options.limit);
        }

        if (options.values !== undefined) {
            for (const aoption of options.values) {
                this.addValue(aoption);
            }
        }

        if (options.value !== undefined) {
            this.setValue(options.value);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Reload the select2 instance
     * @protected
     */
    protected _reload(): void {
        if (typeof (this._element as any).select2 === 'function') {
            (this._element as any).select2({
                theme: 'bootstrap4',
                maximumSelectionLength: this._limit
            });
        } else {
            console.log('Multiple: Select2 plugin not found!');
        }
    }

    /**
     * Set limit
     * @param {number} limit
     */
    public setLimit(limit: number): void {
        this._limit = limit;
        this._reload();
    }

    /**
     * Add value
     * @param {SelectOption} option
     */
    public addValue(option: SelectOption): void {
        jQuery(`<option value="${UtilHtml.escape(option.key)}">${UtilHtml.escape(option.value)}</option>`).appendTo(this._element);
        this._reload();
    }

    /**
     * clearValues
     */
    public clearValues(): void {
        this._element.empty();
        this._reload();
    }

    /**
     * setValue
     * @param {string[]} values
     */
    public setValue(values: string[]): void {
        this._element.val(values);
        this._element.trigger('change');
    }

    /**
     * getValue
     * @returns {string[]}
     */
    public getValue(): string[] {
        const val = this._element.val();

        if (Array.isArray(val)) {
            return val as string[];
        }

        if (val === null || val === undefined) {
            return [];
        }

        return [String(val)];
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
