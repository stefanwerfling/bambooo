"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonBorderless = void 0;
const Widget_1 = require("../../Widget");
/**
 * ButtonBorderless object
 */
class ButtonBorderless extends Widget_1.Widget {
    /**
     * title
     * @protected
     * @member {string}
     */
    _title = '';
    /**
     * icon
     * @protected
     * @member {string}
     */
    _icon = '';
    /**
     * click enable
     * @protected
     * @member {boolean}
     */
    _clickEnable = true;
    /**
     * Constructor
     * @param {ButtonBorderlessOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<a href="#" class="text-muted"/>');
        super(options);
        this.setValue(options.title, options.icon);
        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }
        if (options.clickEnable !== undefined) {
            this.setClickEnable(options.clickEnable);
        }
    }
    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    setValue(title, icon) {
        if (title) {
            this._title = title;
        }
        if (icon) {
            this._icon = icon;
        }
        this._element.empty();
        if (this._icon !== '') {
            this._element.append(`<i class="fas ${this._icon}" />`);
        }
        if (this._title !== '') {
            if (this._icon !== '') {
                this._element.append(' ');
            }
            this._element.append(this._title);
        }
    }
    /**
     * setOnClickFn
     * @param {ButtonDefaultClickFn} onClick
     */
    setOnClickFn(onClick) {
        this._element.off('click').on('click', () => {
            if (this._clickEnable) {
                onClick();
            }
        });
    }
    /**
     * setClickEnable
     * @param {boolean} enable
     */
    setClickEnable(enable) {
        this._clickEnable = enable;
    }
}
exports.ButtonBorderless = ButtonBorderless;
