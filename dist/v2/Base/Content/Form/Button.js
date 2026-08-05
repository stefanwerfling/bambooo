"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = exports.ButtonShape = exports.ButtonType = void 0;
const Widget_1 = require("../../Widget");
const ButtonClass_1 = require("../Button/ButtonClass");
/**
 * ButtonType
 */
var ButtonType;
(function (ButtonType) {
    ButtonType["default"] = "default";
    ButtonType["borderless"] = "borderless";
    ButtonType["cardCollapse"] = "cardCollapse";
})(ButtonType || (exports.ButtonType = ButtonType = {}));
/**
 * Button Shape
 */
var ButtonShape;
(function (ButtonShape) {
    ButtonShape["none"] = "";
    ButtonShape["lg"] = "btn-lg";
    ButtonShape["sm"] = "btn-sm";
    ButtonShape["xs"] = "btn-xs";
    ButtonShape["flat"] = "btn-flat";
})(ButtonShape || (exports.ButtonShape = ButtonShape = {}));
/**
 * Button object
 */
class Button extends Widget_1.Widget {
    /**
     * click enable
     * @protected
     * @member {boolean}
     */
    _clickEnable = true;
    /**
     * Constructor
     * @param {ButtonOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        const type = options.type ?? ButtonType.default;
        const btnClass = options.btnClass ?? ButtonClass_1.ButtonClass.default;
        const shape = options.shape ?? ButtonShape.none;
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const classes = [];
        switch (type) {
            case ButtonType.borderless:
                options.element = jQuery('<a href="#"/>');
                classes.push('text-muted');
                break;
            case ButtonType.cardCollapse:
                options.element = jQuery('<button type="button" data-card-widget="collapse"><i class="fas fa-plus"></i></button>');
                classes.push('btn', 'btn-tool');
                break;
            default:
                options.element = jQuery('<button type="button"/>');
                classes.push('btn', btnClass);
                if (shape !== ButtonShape.none && shape !== '') {
                    classes.push(`${shape}`);
                }
        }
        options.class = classes.concat(options.class);
        super(options);
        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }
        if (options.clickEnable !== undefined) {
            this.setClickEnable(options.clickEnable);
        }
        if (options.disabled !== undefined) {
            this.setDisabled(options.disabled);
        }
    }
    /**
     * setOnClickFn
     * @param {ButtonClickFn} onClick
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
    /**
     * setDisabled
     * @param {boolean} disable
     */
    setDisabled(disable) {
        this.setClickEnable(!disable);
        if (disable) {
            this._element.addClass('disabled');
        }
        else {
            this._element.removeClass('disabled');
        }
    }
}
exports.Button = Button;
