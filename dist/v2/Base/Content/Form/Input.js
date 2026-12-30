"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = exports.InputType = void 0;
const moment_1 = __importDefault(require("moment"));
const Widget_1 = require("../../Widget");
const Icon_1 = require("../Icon/Icon");
/**
 * InputType
 */
var InputType;
(function (InputType) {
    InputType["text"] = "text";
    InputType["number"] = "number";
    InputType["range"] = "range";
    InputType["password"] = "password";
    InputType["colorpicker"] = "colorpicker";
    InputType["date"] = "date";
    InputType["datetime"] = "datetime";
    InputType["time"] = "time";
    InputType["daterange"] = "daterange";
})(InputType || (exports.InputType = InputType = {}));
/**
 * Input object
 */
class Input extends Widget_1.Widget {
    /**
     * type
     * @protected
     * @member {InputType}
     */
    _type = InputType.text;
    /**
     * type options
     * @protected
     * @member {InputTypeOptions}
     */
    _typeOptions = {};
    /**
     * input element
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    _input;
    /**
     * Constructor
     * @param {InputOptions} opt
     */
    constructor(opt) {
        let options = {};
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
            options.element = jQuery('<div class="input-group" data-target-input="nearest"></div>');
            options.class = ['date'].concat(options.class);
        }
        else {
            let ttype = `${type}`;
            const extraClass = [];
            if (type === InputType.colorpicker) {
                // Use the Bootstrap 5 native colour input — the legacy
                // bootstrap-colorpicker plugin is Bootstrap 4 only and throws on
                // Bootstrap 5 (Popover.getTipElement was removed).
                ttype = 'color';
                extraClass.push('form-control-color');
            }
            else if (type === InputType.datetime) {
                // native HTML type is datetime-local
                ttype = 'datetime-local';
            }
            options.element = jQuery(`<input type="${ttype}" placeholder="">`);
            options.class = ['form-control', ...extraClass].concat(options.class);
        }
        super(options);
        this._type = type;
        this._typeOptions = options.typeOptions ?? {};
        if (useInputGroup) {
            const tid = options.id ?? `input${this._uniqId()}`;
            this._input = jQuery('<input type="text" class="form-control datetimepicker-input" placeholder="">').appendTo(this._element);
            this._input.attr('id', tid);
            this._input.attr('data-target', `#${tid}`);
            this._element.attr('id', `${tid}g`);
            // Bootstrap 5 (AdminLTE 4) dropped the `.input-group-append` wrapper;
            // the `.input-group-text` is placed directly in the `.input-group`.
            const button = jQuery(`<span class="input-group-text" data-target="#${tid}" data-toggle="datetimepicker"></span>`).appendTo(this._element);
            let lang = 'de';
            if (this._typeOptions.lang) {
                lang = this._typeOptions.lang;
            }
            switch (type) {
                // Date --------------------------------------------------------------------------------------------
                case InputType.date:
                    new Icon_1.Icon({ symbol: Icon_1.IconFa.calendar }).appendTo(button);
                    let dformat = 'YYYY-MM-DD';
                    if (this._typeOptions.date_format) {
                        dformat = this._typeOptions.date_format;
                    }
                    if (typeof this._input.datetimepicker === 'function') {
                        this._input.datetimepicker({
                            format: dformat,
                            lang: lang
                        });
                    }
                    else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;
                // Time --------------------------------------------------------------------------------------------
                case InputType.time:
                    new Icon_1.Icon({ symbol: Icon_1.IconFa.clock }).appendTo(button);
                    let tformat = 'hh:mm';
                    if (this._typeOptions.time_format) {
                        tformat = this._typeOptions.time_format;
                    }
                    if (typeof this._input.datetimepicker === 'function') {
                        this._input.datetimepicker({
                            format: tformat,
                            lang: lang
                        });
                    }
                    else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;
                // Date-Range --------------------------------------------------------------------------------------
                case InputType.daterange:
                    new Icon_1.Icon({ symbol: Icon_1.IconFa.calendar }).appendTo(button);
                    let drformat = 'YYYY-MM-DD';
                    if (this._typeOptions.date_format) {
                        drformat = this._typeOptions.date_format;
                    }
                    let ranges = {};
                    if (this._typeOptions.ranges) {
                        ranges = this._typeOptions.ranges;
                    }
                    if (typeof this._input.datetimepicker === 'function') {
                        this._input.datetimepicker({
                            format: drformat,
                            ranges: ranges,
                            lang: lang,
                            startDate: (0, moment_1.default)().startOf('month'),
                            endDate: (0, moment_1.default)().endOf('month')
                        });
                    }
                    else {
                        console.log('Input: Datetimepicker plugin not found!');
                    }
                    break;
            }
        }
        else {
            this._input = this._element;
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
    setChangeFn(onChangeFn) {
        this._input.off('input.bambooo change.bambooo');
        if (onChangeFn !== null) {
            this._input.on('input.bambooo change.bambooo', () => {
                onChangeFn(this.getValue());
            });
        }
    }
    /**
     * Return the native input element
     * @returns {JQuery<HTMLInputElement>}
     */
    getInputElement() {
        return this._input;
    }
    /**
     * setPlaceholder
     * @param {string} placeholder
     */
    setPlaceholder(placeholder) {
        this._input.attr('placeholder', placeholder);
    }
    /**
     * setValue
     * @param {string} value
     */
    setValue(value) {
        // Native inputs (incl. type=date/time/datetime-local/color) take the
        // value directly; date/time expect the ISO value (YYYY-MM-DD / HH:mm).
        this._input.val(value);
    }
    /**
     * getValue
     * @returns {string}
     */
    getValue() {
        return `${this._input.val()}`;
    }
    /**
     * Set the value as number, use it by InputType.number
     * @param {number} num
     */
    setValueNum(num) {
        this.setValue(`${num}`);
    }
    /**
     * Return the value as number, use it by InputType.number
     * @returns {number}
     */
    getValueNum() {
        const num = parseInt(this.getValue(), 10);
        return isNaN(num) ? 0 : num;
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        }
        else {
            this._input.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._input.is('[disabled=disabled]');
    }
}
exports.Input = Input;
