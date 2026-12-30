"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormGroup = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * FormGroup object
 */
class FormGroup extends Widget_1.Widget {
    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    _label = null;
    /**
     * required marker
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    _required = null;
    /**
     * help text
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    _help = null;
    /**
     * error message
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    _error = null;
    /**
     * Constructor
     * @param {FormGroupOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        // Bootstrap 5 removed the `.form-group` bottom margin, so add `mb-3`
        // to keep vertical breathing room between form rows.
        options.class = ['form-group', 'mb-3'].concat(options.class);
        super(options);
        if (options.label !== undefined) {
            this.setLabel(options.label);
        }
        if (options.required !== undefined) {
            this.setRequired(options.required);
        }
        if (options.help !== undefined) {
            this.setHelp(options.help);
        }
    }
    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    _getLabel() {
        if (this._label === null) {
            this._label = jQuery('<label class="form-label"/>').prependTo(this._element);
        }
        return this._label;
    }
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label) {
        Component_1.Component.appendContentTo(this._getLabel().empty(), label);
        if (this._required !== null) {
            this._required.appendTo(this._getLabel());
        }
    }
    /**
     * Show or hide the required marker (*) behind the label
     * @param {boolean} required
     */
    setRequired(required) {
        if (required) {
            if (this._required === null) {
                this._required = jQuery('<span class="text-danger ms-1" aria-hidden="true"/>').text('*');
            }
            this._required.appendTo(this._getLabel());
        }
        else if (this._required !== null) {
            this._required.remove();
            this._required = null;
        }
    }
    /**
     * Is the required marker shown
     * @returns {boolean}
     */
    isRequired() {
        return this._required !== null;
    }
    /**
     * Set a help text below the control (empty string removes it)
     * @param {string} help
     */
    setHelp(help) {
        if (help === '') {
            this._help?.remove();
            this._help = null;
            return;
        }
        if (this._help === null) {
            this._help = jQuery('<div class="form-text"/>');
        }
        this._help.text(help).appendTo(this._element);
    }
    /**
     * Return the form controls of the group
     * @protected
     * @returns {JQuery}
     */
    _getControls() {
        return this._element.find('.form-control, .form-select, .form-check-input, select');
    }
    /**
     * Mark the group invalid and show the message (text, not HTML)
     * @param {string} message
     */
    setError(message) {
        this._getControls().addClass('is-invalid').attr('aria-invalid', 'true');
        if (this._error === null) {
            this._error = jQuery('<div class="invalid-feedback d-block"/>');
        }
        this._error.text(message).appendTo(this._element);
    }
    /**
     * Return the shown error message or null
     * @returns {string|null}
     */
    getError() {
        return this._error === null ? null : this._error.text();
    }
    /**
     * Remove the error mark and message
     */
    clearError() {
        this._getControls().removeClass('is-invalid').removeAttr('aria-invalid');
        this._error?.remove();
        this._error = null;
    }
    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    getLabelElement() {
        return this._getLabel();
    }
    /**
     * Clear the elements from the group
     */
    clear() {
        if (this._label !== null) {
            this._label.detach();
        }
        this._element.empty();
        if (this._label !== null) {
            this._label.prependTo(this._element);
        }
    }
}
exports.FormGroup = FormGroup;
