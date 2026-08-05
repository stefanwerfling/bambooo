"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormGroupButton = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * FormGroupButton object
 */
class FormGroupButton extends Widget_1.Widget {
    /**
     * clickable button element
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    _button;
    /**
     * click function
     * @protected
     * @member {FormGroupButtonClickFn}
     */
    _click;
    /**
     * Constructor
     * @param {FormGroupButtonOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="input-group"></div>');
        super(options);
        // Bootstrap 5 dropped .input-group-append; the input-group-text is the clickable button.
        this._button = jQuery('<span class="input-group-text"></span>').appendTo(this._element);
        this._button.css({
            'cursor': 'pointer'
        });
        this._button.on('click', () => {
            if (this._click) {
                this._click();
            }
        });
        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }
        if (options.icon !== undefined) {
            Component_1.Component.appendContentTo(this.getIconElement(), options.icon);
        }
    }
    /**
     * getButtonElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    getButtonElement() {
        return this._button;
    }
    /**
     * getIconElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    getIconElement() {
        return this._button;
    }
    /**
     * setOnClickFn
     * @param {FormGroupButtonClickFn} onClick
     */
    setOnClickFn(onClick) {
        this._click = onClick;
    }
}
exports.FormGroupButton = FormGroupButton;
