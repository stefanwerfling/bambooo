import moment from 'moment';
import { Widget, WidgetOptions } from '../../Widget.js';
/**
 * Change callback for a {@link DateRangeButton}. Fires on apply and on clear
 * (null/null when cleared).
 */
export type DateRangeChangeFn = (start: moment.Moment | null, end: moment.Moment | null) => void;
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
     * Placeholder label shown when no range is picked (text, not HTML). Default:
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
export declare class DateRangeButton extends Widget {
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
    protected _start: moment.Moment | null;
    /**
     * selected end
     * @protected
     * @member {moment.Moment|null}
     */
    protected _end: moment.Moment | null;
    /**
     * change callback
     * @protected
     * @member {DateRangeChangeFn|null}
     */
    protected _onChange: DateRangeChangeFn | null;
    /**
     * Constructor
     * @param {DateRangeButtonOptions} opt
     */
    constructor(opt?: DateRangeButtonOptions);
    /**
     * Set the selected range (updates the label + picker + fires onChange).
     * @param {moment.Moment} start
     * @param {moment.Moment} end
     */
    setRange(start: moment.Moment, end: moment.Moment): void;
    /**
     * Currently selected start (or null).
     * @returns {moment.Moment|null}
     */
    getStart(): moment.Moment | null;
    /**
     * Currently selected end (or null).
     * @returns {moment.Moment|null}
     */
    getEnd(): moment.Moment | null;
    /**
     * ISO (format) start, or '' when unset.
     * @returns {string}
     */
    getStartIso(): string;
    /**
     * ISO (format) end, or '' when unset.
     * @returns {string}
     */
    getEndIso(): string;
    /**
     * Reset to "no range" (fires onChange with null/null).
     */
    clear(): void;
    /**
     * Set the change callback.
     * @param {DateRangeChangeFn} fn
     */
    setOnChange(fn: DateRangeChangeFn): void;
    /**
     * The standard preset ranges.
     * @protected
     * @returns {DateRanges}
     */
    protected static _defaultRanges(): DateRanges;
}
