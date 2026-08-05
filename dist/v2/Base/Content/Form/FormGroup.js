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
