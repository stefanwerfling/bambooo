"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonDefault = exports.ButtonDefaultPosition = exports.ButtonDefaultType = void 0;
const Button_1 = require("../Form/Button");
const ButtonClass_1 = require("./ButtonClass");
/**
 * ButtonDefaultType
 */
var ButtonDefaultType;
(function (ButtonDefaultType) {
    ButtonDefaultType["none"] = "";
    ButtonDefaultType["small"] = "btn-sm";
})(ButtonDefaultType || (exports.ButtonDefaultType = ButtonDefaultType = {}));
/**
 * Button default Position
 */
var ButtonDefaultPosition;
(function (ButtonDefaultPosition) {
    ButtonDefaultPosition["left"] = "";
    ButtonDefaultPosition["right"] = "float-right";
})(ButtonDefaultPosition || (exports.ButtonDefaultPosition = ButtonDefaultPosition = {}));
/**
 * ButtonDefault object
 */
class ButtonDefault extends Button_1.Button {
    /**
     * class
     * @protected
     * @member {ButtonClass}
     */
    _class = ButtonClass_1.ButtonClass.default;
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
     * Constructor
     * @param {ButtonDefaultOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.type = Button_1.ButtonType.default;
        const btnClass = options.btnClass ?? ButtonClass_1.ButtonClass.default;
        options.btnClass = btnClass;
        if (options.shape === undefined) {
            options.shape = ButtonDefaultType.small;
        }
        const position = options.position ?? ButtonDefaultPosition.left;
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        if (position !== ButtonDefaultPosition.left) {
            options.class = [position, ...options.class];
        }
        super(options);
        this._class = btnClass;
        this.setValue(options.title, options.icon);
    }
    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    setValue(title, icon) {
        if (title !== undefined) {
            this._title = title;
        }
        if (icon !== undefined) {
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
     * Set button class
     * @param {ButtonClass} btnClass
     */
    setBtnClass(btnClass = ButtonClass_1.ButtonClass.default) {
        this._element.removeClass(this._class);
        this._element.addClass(btnClass);
        this._class = btnClass;
    }
}
exports.ButtonDefault = ButtonDefault;
