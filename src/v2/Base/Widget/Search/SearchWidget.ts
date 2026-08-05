import 'jquery';
import 'select2';
import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Search widget select 2 ajax params
 */
export interface SearchWidgetSelect2AjaxParams {
    data: any;
    url: string;
    method?: string;
    headers?: {[key: string]: string};
}

/**
 * Search widget select 2 ajax transport
 */
export type SearchWidgetSelect2AjaxTransport = (
    params: SearchWidgetSelect2AjaxParams,
    success: (data: any) => void,
    failure: (jqXHR: JQuery.jqXHR|undefined, textStatus: string, errorThrown: string) => void
) => Promise<void|JQuery.jqXHR>;

/**
 * Search widget select 2 ajax transport ext
 */
export type SearchWidgetSelect2AjaxTransportExt<T> = (
    params: SearchWidgetSelect2AjaxParams,
    success: (data: any) => void,
    failure: (jqXHR: JQuery.jqXHR|undefined, textStatus: string, errorThrown: string) => void,
    options?: T
) => Promise<void|JQuery.jqXHR>;

/**
 * Search widget data
 */
export type SearchWidgetData = {
    id: string;
    text: string;
};

/**
 * Transform data for selection list, return a jquery object
 */
export type SearchWidgetOnTemplateResult = (entryData: SearchWidgetData) => string|JQuery|null;

/**
 * Transform data for selection
 */
export type SearchWidgetOnTemplateSelection = (entryData: SearchWidgetData) => string|JQuery;

/**
 * On event
 */
export type SearchWidgetOnEvent = (event: {params: any} & JQuery.Event) => void;

/**
 * Search widget select options
 * @protected
 */
type SearchWidgetSelectOptions = {
    theme: string;
    placeholder: string;
    data: null|SearchWidgetData[];
    ajax: null|{
        url: string;
        dataType: string;
    }|{
        transport: SearchWidgetSelect2AjaxTransport;
    };
    allowClear: boolean;
    maximumSelectionLength: number;
    templateResult: SearchWidgetOnTemplateResult;
    templateSelection: SearchWidgetOnTemplateSelection;
};

/**
 * Search widget options
 */
export type SearchWidgetOptions = WidgetOptions & {

    /**
     * Placeholder text
     * @member {string}
     */
    placeholder?: string;

    /**
     * Static data list for the select
     * @member {SearchWidgetData[]}
     */
    data?: SearchWidgetData[];

    /**
     * Request url for ajax data
     * @member {string}
     */
    requestUrl?: string;

    /**
     * Request transport for ajax data
     * @member {SearchWidgetSelect2AjaxTransportExt<unknown>}
     */
    requestTransport?: SearchWidgetSelect2AjaxTransportExt<unknown>;

    /**
     * Allow to clear the selection
     * @member {boolean}
     */
    allowClear?: boolean;

    /**
     * Maximum selection length
     * @member {number}
     */
    maximumSelectionLength?: number;

    /**
     * On template result callback
     * @member {SearchWidgetOnTemplateResult}
     */
    onTemplateResult?: SearchWidgetOnTemplateResult;

    /**
     * On template selection callback
     * @member {SearchWidgetOnTemplateSelection}
     */
    onTemplateSelection?: SearchWidgetOnTemplateSelection;

    /**
     * On select event callback
     * @member {SearchWidgetOnEvent}
     */
    onSelect?: SearchWidgetOnEvent;

    /**
     * On unselect event callback
     * @member {SearchWidgetOnEvent}
     */
    onUnselect?: SearchWidgetOnEvent;

    /**
     * On selecting event callback
     * @member {SearchWidgetOnEvent}
     */
    onSelecting?: SearchWidgetOnEvent;

    /**
     * Initial value for the selection
     * @member {SearchWidgetData}
     */
    value?: SearchWidgetData;

    /**
     * Initial values for the selection
     * @member {SearchWidgetData[]}
     */
    values?: SearchWidgetData[];
};

/**
 * Search widget (select2 wrapper)
 */
export class SearchWidget extends Widget implements IReadOnly {

    /**
     * Select2 object
     * @protected
     * @member {JQuery<HTMLSelectElement>}
     */
    protected _select: JQuery<HTMLSelectElement>;

    /**
     * Select options
     * @protected
     * @member {SearchWidgetSelectOptions}
     */
    protected _selectOptions: SearchWidgetSelectOptions = {
        theme: 'bootstrap4',
        placeholder: '',
        data: null,
        ajax: null,
        allowClear: false,
        maximumSelectionLength: 1,
        templateResult: (entryData): string => {
            return entryData.text;
        },
        templateSelection: (entryData): string => {
            return entryData.text;
        }
    };

    /**
     * Constructor
     * @param {SearchWidgetOptions} opt
     */
    public constructor(opt?: SearchWidgetOptions) {
        let options: SearchWidgetOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<div/>');

        super(options);

        this._select = jQuery<HTMLSelectElement>('<select class="select2bs4" multiple="multiple" style="width: 100%;">').appendTo(this._element);
        this._updateSelect();

        if (options.placeholder !== undefined) {
            this.setPlaceholder(options.placeholder);
        }

        if (options.data !== undefined) {
            this.setData(options.data);
        }

        if (options.requestUrl !== undefined) {
            this.setRequestUrl(options.requestUrl);
        }

        if (options.requestTransport !== undefined) {
            this.setRequestTransport(options.requestTransport);
        }

        if (options.allowClear !== undefined) {
            this.setAllowClear(options.allowClear);
        }

        if (options.maximumSelectionLength !== undefined) {
            this.setMaximumSelectionLength(options.maximumSelectionLength);
        }

        if (options.onTemplateResult !== undefined) {
            this.setOnTemplateResult(options.onTemplateResult);
        }

        if (options.onTemplateSelection !== undefined) {
            this.setOnTemplateSelection(options.onTemplateSelection);
        }

        if (options.onSelect !== undefined) {
            this.setOnSelect(options.onSelect);
        }

        if (options.onUnselect !== undefined) {
            this.setOnUnselect(options.onUnselect);
        }

        if (options.onSelecting !== undefined) {
            this.setOnSelecting(options.onSelecting);
        }

        if (options.value !== undefined) {
            this.setValue(options.value);
        }

        if (options.values !== undefined) {
            this.setValues(options.values);
        }
    }

    /**
     * Set read only
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._select.attr('disabled', 'disabled');
        } else {
            this._select.removeAttr('disabled');
        }
    }

    /**
     * Is read only
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._select.is('[disabled=disabled]');
    }

    /**
     * Update the select
     * @protected
     */
    protected _updateSelect(): void {
        this._select.select2(this._selectOptions as any);
    }

    /**
     * setPlaceholder
     * @param {string} placeholder
     */
    public setPlaceholder(placeholder: string): void {
        this._selectOptions.placeholder = placeholder;
        this._updateSelect();
    }

    /**
     * Set data list for select
     * @param {SearchWidgetData[]} data
     */
    public setData(data: SearchWidgetData[]): void {
        this._selectOptions.data = data;
        this._selectOptions.ajax = null;
        this._updateSelect();
    }

    /**
     * Set the request url
     * @param {string} url
     */
    public setRequestUrl(url: string): void {
        this._selectOptions.ajax = {
            url: url,
            dataType: 'json'
        };
        this._selectOptions.data = null;
        this._updateSelect();
    }

    /**
     * Set request transport
     * @param {SearchWidgetSelect2AjaxTransportExt<T>} cTransport
     * @param {T} options
     * @template T
     */
    public setRequestTransport<T>(cTransport: SearchWidgetSelect2AjaxTransportExt<T>, options?: T): void {
        this._selectOptions.ajax = {
            transport: (params, success, failure): Promise<void|JQuery.jqXHR> => {
                return cTransport(params, success, failure, options);
            }
        };

        this._selectOptions.data = null;
        this._updateSelect();
    }

    /**
     * Set allow to clear
     * @param {boolean} allow
     */
    public setAllowClear(allow: boolean): void {
        this._selectOptions.allowClear = allow;
        this._updateSelect();
    }

    /**
     * Set the maximum selection length
     * @param {number} len
     */
    public setMaximumSelectionLength(len: number): void {
        this._selectOptions.maximumSelectionLength = len;
        this._updateSelect();
    }

    /**
     * Set the on template result
     * @param {SearchWidgetOnTemplateResult|null} on
     */
    public setOnTemplateResult(on: SearchWidgetOnTemplateResult|null): void {
        if (on === null) {
            this._selectOptions.templateResult = (entryData): string => {
                return entryData.text;
            };
        } else {
            this._selectOptions.templateResult = on;
        }

        this._updateSelect();
    }

    /**
     * Set the on template selection
     * @param {SearchWidgetOnTemplateSelection|null} on
     */
    public setOnTemplateSelection(on: SearchWidgetOnTemplateSelection|null): void {
        if (on === null) {
            this._selectOptions.templateSelection = (entryData): string => {
                return entryData.text;
            };
        } else {
            this._selectOptions.templateSelection = on;
        }

        this._updateSelect();
    }

    /**
     * setOnSelect
     * @param {SearchWidgetOnEvent} on
     */
    public setOnSelect(on: SearchWidgetOnEvent): void {
        this._select.off('select2:select');
        (this._select as any).on('select2:select', on);
    }

    /**
     * Set on unselect
     * @param {SearchWidgetOnEvent} on
     */
    public setOnUnselect(on: SearchWidgetOnEvent): void {
        this._select.off('select2:unselect');
        (this._select as any).on('select2:unselect', on);
    }

    /**
     * Set on selecting
     * @param {SearchWidgetOnEvent} on
     */
    public setOnSelecting(on: SearchWidgetOnEvent): void {
        this._select.off('select2:selecting');
        (this._select as any).on('select2:selecting', on);
    }

    /**
     * Add class
     * @param {string} aclass
     */
    public override addClass(aclass: string): void {
        jQuery(this._select.data('select2').$container).addClass(aclass);
    }

    /**
     * Remove class
     * @param {string} aclass
     */
    public removeClass(aclass: string): void {
        jQuery(this._select.data('select2').$container).removeClass(aclass);
    }

    /**
     * Return the value from selection
     * @returns {SearchWidgetData|null}
     */
    public getValue(): SearchWidgetData|null {
        const data = this._select.select2('data');

        if (Array.isArray(data) && data.length > 0) {
            return data[0] as SearchWidgetData;
        }

        return null;
    }

    /**
     * Return multiple values from selection
     * @returns {SearchWidgetData[]}
     */
    public getValues(): SearchWidgetData[] {
        const data = this._select.select2('data');

        if (Array.isArray(data) && data.length > 0) {
            return data as SearchWidgetData[];
        }

        return [];
    }

    /**
     * Set the value
     * @param {SearchWidgetData|null} value
     */
    public setValue(value: SearchWidgetData|null): void {
        if (value === null) {
            this.setValues(null);
        } else {
            this.setValues([value]);
        }
    }

    /**
     * Set values
     * @param {SearchWidgetData[]|null} values
     */
    public setValues(values: SearchWidgetData[]|null): void {
        this.clear();

        if (values === null || values.length === 0) {
            return;
        }

        for (const value of values) {
            const option = new Option(value?.text, value?.id, true, true);
            this._select.append(option);
        }

        this._select.trigger('change');

        this._select.trigger({
            type: 'select2:select',
            params: {
                data: values
            }
        } as any);
    }

    /**
     * Clear selects
     */
    public clear(): void {
        this._select.empty().trigger('change');
    }

}
