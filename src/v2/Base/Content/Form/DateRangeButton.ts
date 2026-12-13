import moment from 'moment';
import {Widget, WidgetOptions} from '../../Widget.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * Change callback for a {@link DateRangeButton}. Fires on apply and on clear
 * (null/null when cleared).
 */
export type DateRangeChangeFn = (start: moment.Moment|null, end: moment.Moment|null) => void;

/**
 * A set of named preset ranges: label → [start, end].
 */
export interface DateRanges {
    [name: string]: [moment.Moment, moment.Moment];
}

/**
 * DateRangeButton options
 */
export type DateRangeButtonOptions = WidgetOptions & {

    /**
     * Placeholder label shown when no range is picked. Default:
     * 'Date Range picker'.
     * @member {string}
     */
    label?: string;

    /**
     * Leading icon classes. Default: 'far fa-calendar-alt'.
     * @member {string}
     */
    icon?: string;

    /**
     * Show the trailing caret. Default: true.
     * @member {boolean}
     */
    caret?: boolean;

    /**
     * moment display format for the label + picker. Default: 'YYYY-MM-DD'.
     * @member {string}
     */
    format?: string;

    /**
     * Separator between start and end in the label. Default: ' – '.
     * @member {string}
     */
    separator?: string;

    /**
     * Custom preset ranges (merged after the defaults unless
     * `withDefaultRanges` is false).
     * @member {DateRanges}
     */
    ranges?: DateRanges;

    /**
     * Include the standard preset ranges (Today, Yesterday, Last 7/30 Days,
     * This/Last Month). Default: true.
     * @member {boolean}
     */
    withDefaultRanges?: boolean;

    /**
     * daterangepicker `showDropdowns`. Default: true.
     * @member {boolean}
     */
    showDropdowns?: boolean;

    /**
     * daterangepicker `autoUpdateInput`. Default: false.
     * @member {boolean}
     */
    autoUpdateInput?: boolean;

    /**
     * Initial selected range.
     * @member {[moment.Moment, moment.Moment]}
     */
    value?: [moment.Moment, moment.Moment];

    /**
     * Range change callback.
     * @member {DateRangeChangeFn}
     */
    onChange?: DateRangeChangeFn;
};

/**
 * DateRangeButton — a button that opens a daterangepicker with presets and
 * reports the chosen range.
 *
 * `daterangepicker` is an optional peer dependency loaded globally by the
 * consumer (its jQuery plugin). The plugin call is guarded, so the button still
 * renders (and `clear`/`setRange` still work) when the plugin is absent — only
 * the popup requires it. Generalized from mwpa's DateRangeButton.
 */
export class DateRangeButton extends Widget {

    /**
     * label span
     * @protected
     * @member {JQuery}
     */
    protected _label: JQuery;

    /**
     * placeholder text
     * @protected
     * @member {string}
     */
    protected _placeholder: string;

    /**
     * display format
     * @protected
     * @member {string}
     */
    protected _format: string;

    /**
     * label separator
     * @protected
     * @member {string}
     */
    protected _separator: string;

    /**
     * selected start
     * @protected
     * @member {moment.Moment|null}
     */
    protected _start: moment.Moment|null = null;

    /**
     * selected end
     * @protected
     * @member {moment.Moment|null}
     */
    protected _end: moment.Moment|null = null;

    /**
     * change callback
     * @protected
     * @member {DateRangeChangeFn|null}
     */
    protected _onChange: DateRangeChangeFn|null = null;

    /**
     * Constructor
     * @param {DateRangeButtonOptions} opt
     */
    public constructor(opt?: DateRangeButtonOptions) {
        let options: DateRangeButtonOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLButtonElement>('<button type="button" class="btn btn-default"/>');

        super(options);

        this._placeholder = options.label ?? 'Date Range picker';
        this._format = options.format ?? 'YYYY-MM-DD';
        this._separator = options.separator ?? ' – ';

        const icon = options.icon ?? 'far fa-calendar-alt';
        const caret = options.caret !== false ? ' <i class="fas fa-caret-down"></i>' : '';

        this._element.append(`<i class="${UtilHtml.escape(icon)}"></i> <span class="label">${UtilHtml.escape(this._placeholder)}</span>${caret}`);
        this._label = this._element.find('span.label');

        if (options.onChange !== undefined) {
            this._onChange = options.onChange;
        }

        const ranges: DateRanges = {
            ...(options.withDefaultRanges !== false ? DateRangeButton._defaultRanges() : {}),
            ...(options.ranges ?? {})
        };

        const picker = this._element as unknown as {daterangepicker?: (config: unknown) => void};

        if (typeof picker.daterangepicker === 'function') {
            picker.daterangepicker({
                autoUpdateInput: options.autoUpdateInput ?? false,
                showDropdowns: options.showDropdowns ?? true,
                locale: {
                    format: this._format
                },
                ranges
            });

            this._element.on('apply.daterangepicker', (_event, applied): void => {
                const p = applied as {startDate: moment.Moment; endDate: moment.Moment};
                this.setRange(p.startDate.clone(), p.endDate.clone());
            });

            this._element.on('cancel.daterangepicker', (): void => {
                this.clear();
            });
        }

        if (options.value !== undefined) {
            this.setRange(options.value[0], options.value[1]);
        }
    }

    /**
     * Set the selected range (updates the label + picker + fires onChange).
     * @param {moment.Moment} start
     * @param {moment.Moment} end
     */
    public setRange(start: moment.Moment, end: moment.Moment): void {
        this._start = start;
        this._end = end;

        this._label.text(`${start.format(this._format)}${this._separator}${end.format(this._format)}`);

        const data = this._element.data('daterangepicker') as {setStartDate?: (d: moment.Moment) => void; setEndDate?: (d: moment.Moment) => void}|undefined;

        if (data && data.setStartDate && data.setEndDate) {
            data.setStartDate(start);
            data.setEndDate(end);
        }

        if (this._onChange !== null) {
            this._onChange(this._start, this._end);
        }
    }

    /**
     * Currently selected start (or null).
     * @returns {moment.Moment|null}
     */
    public getStart(): moment.Moment|null {
        return this._start;
    }

    /**
     * Currently selected end (or null).
     * @returns {moment.Moment|null}
     */
    public getEnd(): moment.Moment|null {
        return this._end;
    }

    /**
     * ISO (format) start, or '' when unset.
     * @returns {string}
     */
    public getStartIso(): string {
        return this._start ? this._start.format(this._format) : '';
    }

    /**
     * ISO (format) end, or '' when unset.
     * @returns {string}
     */
    public getEndIso(): string {
        return this._end ? this._end.format(this._format) : '';
    }

    /**
     * Reset to "no range" (fires onChange with null/null).
     */
    public clear(): void {
        this._start = null;
        this._end = null;
        this._label.text(this._placeholder);

        if (this._onChange !== null) {
            this._onChange(null, null);
        }
    }

    /**
     * Set the change callback.
     * @param {DateRangeChangeFn} fn
     */
    public setOnChange(fn: DateRangeChangeFn): void {
        this._onChange = fn;
    }

    /**
     * The standard preset ranges.
     * @protected
     * @returns {DateRanges}
     */
    protected static _defaultRanges(): DateRanges {
        return {
            'Today': [moment(), moment()],
            'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
            'Last 7 Days': [moment().subtract(6, 'days'), moment()],
            'Last 30 Days': [moment().subtract(29, 'days'), moment()],
            'This Month': [moment().startOf('month'), moment().endOf('month')],
            'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
        };
    }

}
