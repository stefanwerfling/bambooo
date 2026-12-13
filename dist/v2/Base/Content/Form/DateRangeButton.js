"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateRangeButton = void 0;
const moment_1 = __importDefault(require("moment"));
const Widget_js_1 = require("../../Widget.js");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * DateRangeButton — a button that opens a daterangepicker with presets and
 * reports the chosen range.
 *
 * `daterangepicker` is an optional peer dependency loaded globally by the
 * consumer (its jQuery plugin). The plugin call is guarded, so the button still
 * renders (and `clear`/`setRange` still work) when the plugin is absent — only
 * the popup requires it. Generalized from mwpa's DateRangeButton.
 */
class DateRangeButton extends Widget_js_1.Widget {
    /**
     * label span
     * @protected
     * @member {JQuery}
     */
    _label;
    /**
     * placeholder text
     * @protected
     * @member {string}
     */
    _placeholder;
    /**
     * display format
     * @protected
     * @member {string}
     */
    _format;
    /**
     * label separator
     * @protected
     * @member {string}
     */
    _separator;
    /**
     * selected start
     * @protected
     * @member {moment.Moment|null}
     */
    _start = null;
    /**
     * selected end
     * @protected
     * @member {moment.Moment|null}
     */
    _end = null;
    /**
     * change callback
     * @protected
     * @member {DateRangeChangeFn|null}
     */
    _onChange = null;
    /**
     * Constructor
     * @param {DateRangeButtonOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<button type="button" class="btn btn-default"/>');
        super(options);
        this._placeholder = options.label ?? 'Date Range picker';
        this._format = options.format ?? 'YYYY-MM-DD';
        this._separator = options.separator ?? ' – ';
        const icon = options.icon ?? 'far fa-calendar-alt';
        const caret = options.caret !== false ? ' <i class="fas fa-caret-down"></i>' : '';
        this._element.append(`<i class="${UtilHtml_js_1.UtilHtml.escape(icon)}"></i> <span class="label">${UtilHtml_js_1.UtilHtml.escape(this._placeholder)}</span>${caret}`);
        this._label = this._element.find('span.label');
        if (options.onChange !== undefined) {
            this._onChange = options.onChange;
        }
        const ranges = {
            ...(options.withDefaultRanges !== false ? DateRangeButton._defaultRanges() : {}),
            ...(options.ranges ?? {})
        };
        const picker = this._element;
        if (typeof picker.daterangepicker === 'function') {
            picker.daterangepicker({
                autoUpdateInput: options.autoUpdateInput ?? false,
                showDropdowns: options.showDropdowns ?? true,
                locale: {
                    format: this._format
                },
                ranges
            });
            this._element.on('apply.daterangepicker', (_event, applied) => {
                const p = applied;
                this.setRange(p.startDate.clone(), p.endDate.clone());
            });
            this._element.on('cancel.daterangepicker', () => {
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
    setRange(start, end) {
        this._start = start;
        this._end = end;
        this._label.text(`${start.format(this._format)}${this._separator}${end.format(this._format)}`);
        const data = this._element.data('daterangepicker');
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
    getStart() {
        return this._start;
    }
    /**
     * Currently selected end (or null).
     * @returns {moment.Moment|null}
     */
    getEnd() {
        return this._end;
    }
    /**
     * ISO (format) start, or '' when unset.
     * @returns {string}
     */
    getStartIso() {
        return this._start ? this._start.format(this._format) : '';
    }
    /**
     * ISO (format) end, or '' when unset.
     * @returns {string}
     */
    getEndIso() {
        return this._end ? this._end.format(this._format) : '';
    }
    /**
     * Reset to "no range" (fires onChange with null/null).
     */
    clear() {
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
    setOnChange(fn) {
        this._onChange = fn;
    }
    /**
     * The standard preset ranges.
     * @protected
     * @returns {DateRanges}
     */
    static _defaultRanges() {
        return {
            'Today': [(0, moment_1.default)(), (0, moment_1.default)()],
            'Yesterday': [(0, moment_1.default)().subtract(1, 'days'), (0, moment_1.default)().subtract(1, 'days')],
            'Last 7 Days': [(0, moment_1.default)().subtract(6, 'days'), (0, moment_1.default)()],
            'Last 30 Days': [(0, moment_1.default)().subtract(29, 'days'), (0, moment_1.default)()],
            'This Month': [(0, moment_1.default)().startOf('month'), (0, moment_1.default)().endOf('month')],
            'Last Month': [(0, moment_1.default)().subtract(1, 'month').startOf('month'), (0, moment_1.default)().subtract(1, 'month').endOf('month')]
        };
    }
}
exports.DateRangeButton = DateRangeButton;
