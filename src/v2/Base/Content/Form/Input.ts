import moment from 'moment';
import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {Icon, IconFa} from '../Icon/Icon';

/**
 * InputType
 */
export enum InputType {
    text = 'text',
    number = 'number',
    range = 'range',
    password = 'password',
    colorpicker = 'colorpicker',
    date = 'date',
    datetime = 'datetime',
    time = 'time',
    daterange = 'daterange'
}

/**
 * Input date ranges interface
 */
export interface InputDateRanges {
    [key: string]: string|any;
}

/**
 * Input type options
 */
export type InputTypeOptions = {
    ranges?: InputDateRanges;
    date_format?: string;
    time_format?: string;
    lang?: string;
};

/**
 * Input change callback (on every edit)
 */
export type InputChangeFn = (value: string) => void;

/**
 * Input options
 */
export type InputOptions = WidgetOptions & {
    type?: InputType;
    placeholder?: string;
    value?: string;
    typeOptions?: InputTypeOptions;
    readOnly?: boolean;
    change?: InputChangeFn;
};

/**
 * Input object
 */
export class Input extends Widget implements IReadOnly {

    /**
     * type
     * @protected
     * @member {InputType}
     */
    protected _type: InputType = InputType.text;

    /**
     * type options
     * @protected
     * @member {InputTypeOptions}
     */
    protected _typeOptions: InputTypeOptions = {};

    /**
     * input element
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;

    /**
     * Constructor
     * @param {InputOptions} opt
     */
    public constructor(opt?: InputOptions) {
        let options: InputOptions = {};

        if (opt) {
            options = opt;
        }

        const type = options.type ?? InputType.text;

        let useInputGroup = false;

        switch (type) {
            // date/time/datetime use the native Bootstrap 5 inputs (the
            // tempusdominus plugin is Bootstrap 4 and its dropdown does not open
            // under Bootstrap 5); only the range picker keeps the input-group.
            case InputType.daterange:
                useInputGroup = true;
                break;
        }

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        if (useInputGroup) {
            options.element = jQuery<HTMLDivElement>('<div class="input-group" data-target-input="nearest"></div>');
            options.class = ['date'].concat(options.class);
        } else {
            let ttype = `${type}`;
            const extraClass: string[] = [];

            if (type === InputType.colorpicker) {
                // Use the Bootstrap 5 native colour input — the legacy
                // bootstrap-colorpicker plugin is Bootstrap 4 only and throws on
                // Bootstrap 5 (Popover.getTipElement was removed).
                ttype = 'color';
                extraClass.push('form-control-color');
            } else if (type === InputType.datetime) {
                // native HTML type is datetime-local
                ttype = 'datetime-local';
            }

            options.element = jQuery<HTMLInputElement>(`<input type="${ttype}" placeholder="">`);
            options.class = ['form-control', ...extraClass].concat(options.class);
        }

        super(options);

        this._type = type;
        this._typeOptions = options.typeOptions ?? {};

        if (useInputGroup) {
            const tid = options.id ?? `input${this._uniqId()}`;

            this._input = jQuery<HTMLInputElement>(
                '<input type="text" class="form-control datetimepicker-input" placeholder="">'
            ).appendTo(this._element);

            this._input.attr('id', tid);
            this._input.attr('data-target', `#${tid}`);
            this._element.attr('id', `${tid}g`);

            // Bootstrap 5 (AdminLTE 4) dropped the `.input-group-append` wrapper;
            // the `.input-group-text` is placed directly in the `.input-group`.
            const button = jQuery(
                `<span class="input-group-text" data-target="#${tid}" data-toggle="datetimepicker"></span>`
            ).appendTo(this._element);

            let lang = 'de';

            if (this._typeOptions.lang) {
                lang = this._typeOptions.lang;
            }

            switch (type) {
                // Date --------------------------------------------------------------------------------------------
                case InputType.date:
                    new Icon({symbol: IconFa.calendar}).appendTo(button);

                    let dformat = 'YYYY-MM-DD';

                    if (this._typeOptions.date_format) {
                        dformat = this._typeOptions.date_format;
                    }

                    if (typeof (this._input as any).datetimepicker === 'function') {
                        (this._input as any).datetimepicker({
                            format: dformat,
                            lang: lang
                        });
                    } else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;

                // Time --------------------------------------------------------------------------------------------
                case InputType.time:
                    new Icon({symbol: IconFa.clock}).appendTo(button);

                    let tformat = 'hh:mm';

                    if (this._typeOptions.time_format) {
                        tformat = this._typeOptions.time_format;
                    }

                    if (typeof (this._input as any).datetimepicker === 'function') {
                        (this._input as any).datetimepicker({
                            format: tformat,
                            lang: lang
                        });
                    } else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;

                // Date-Range --------------------------------------------------------------------------------------
                case InputType.daterange:
                    new Icon({symbol: IconFa.calendar}).appendTo(button);

                    let drformat = 'YYYY-MM-DD';

                    if (this._typeOptions.date_format) {
                        drformat = this._typeOptions.date_format;
                    }

                    let ranges: InputDateRanges = {};

                    if (this._typeOptions.ranges) {
                        ranges = this._typeOptions.ranges;
                    }

                    if (typeof (this._input as any).datetimepicker === 'function') {
                        (this._input as any).datetimepicker({
                            format: drformat,
                            ranges: ranges,
                            lang: lang,
                            startDate: moment().startOf('month'),
                            endDate: moment().endOf('month')
                        });
                    } else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;
            }
        } else {
            this._input = this._element as JQuery<HTMLInputElement>;

            // Colour uses the native Bootstrap 5 `<input type="color">` (built
            // above) — no plugin needed.
        }

        if (options.placeholder !== undefined) {
            this.setPlaceholder(options.placeholder);
        }

        if (options.value !== undefined) {
            this.setValue(options.value);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }

        if (options.change !== undefined) {
            this.setChangeFn(options.change);
        }
    }

    /**
     * Set the change callback, called on every edit (input and change events)
     * @param {InputChangeFn|null} onChangeFn
     */
    public setChangeFn(onChangeFn: InputChangeFn|null): void {
        this._input.off('input.bambooo change.bambooo');

        if (onChangeFn !== null) {
            this._input.on('input.bambooo change.bambooo', (): void => {
                onChangeFn(this.getValue());
            });
        }
    }

    /**
     * Return the native input element
     * @returns {JQuery<HTMLInputElement>}
     */
    public getInputElement(): JQuery<HTMLInputElement> {
        return this._input;
    }

    /**
     * setPlaceholder
     * @param {string} placeholder
     */
    public setPlaceholder(placeholder: string): void {
        this._input.attr('placeholder', placeholder);
    }

    /**
     * setValue
     * @param {string} value
     */
    public setValue(value: string): void {
        // Native inputs (incl. type=date/time/datetime-local/color) take the
        // value directly; date/time expect the ISO value (YYYY-MM-DD / HH:mm).
        this._input.val(value);
    }

    /**
     * getValue
     * @returns {string}
     */
    public getValue(): string {
        return `${this._input.val()}`;
    }

    /**
     * Set the value as number, use it by InputType.number
     * @param {number} num
     */
    public setValueNum(num: number): void {
        this.setValue(`${num}`);
    }

    /**
     * Return the value as number, use it by InputType.number
     * @returns {number}
     */
    public getValueNum(): number {
        const num = parseInt(this.getValue(), 10);

        return isNaN(num) ? 0 : num;
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        } else {
            this._input.removeAttr('disabled');
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._input.is('[disabled=disabled]');
    }

}
