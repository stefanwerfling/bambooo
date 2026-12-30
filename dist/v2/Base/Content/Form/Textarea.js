"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Textarea = void 0;
const Widget_1 = require("../../Widget");
/**
 * Textarea form element.
 */
class Textarea extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TextareaOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        const rows = options.rows ?? 3;
        options.element = jQuery(`<textarea rows="${rows}"></textarea>`);
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['form-control'].concat(options.class);
        super(options);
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
     * @param {TextareaChangeFn|null} onChangeFn
     */
    setChangeFn(onChangeFn) {
        this._element.off('input.bambooo change.bambooo');
        if (onChangeFn !== null) {
            this._element.on('input.bambooo change.bambooo', () => {
                onChangeFn(this.getValue());
            });
        }
    }
    /**
     * Set the placeholder.
     * @param {string} placeholder
     */
    setPlaceholder(placeholder) {
        this._element.attr('placeholder', placeholder);
    }
    /**
     * Set the value to Textarea.
     * @param {string} value
     */
    setValue(value) {
        this._element.val(value);
    }
    /**
     * Return the value from Textarea.
     * @returns {string}
     */
    getValue() {
        return this._element.val();
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._element.attr('disabled', 'disabled');
        }
        else {
            this._element.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._element.is('[disabled=disabled]');
    }
}
exports.Textarea = Textarea;
