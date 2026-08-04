"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Caret = exports.CaretType = void 0;
const Widget_1 = require("../../Widget");
/**
 * CaretType
 */
var CaretType;
(function (CaretType) {
    CaretType["up"] = "fa-caret-up";
    CaretType["left"] = "fa-caret-left";
    CaretType["down"] = "fa-caret-down";
})(CaretType || (exports.CaretType = CaretType = {}));
/**
 * Caret object
 */
class Caret extends Widget_1.Widget {
    /**
     * Constructor
     * @param {CaretOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        const type = options.type ?? CaretType.up;
        let dp = '';
        switch (type) {
            case CaretType.down:
                dp = 'text-danger';
                break;
            case CaretType.left:
                dp = 'text-warning';
                break;
            case CaretType.up:
                dp = 'text-success';
                break;
        }
        options.element = jQuery('<span/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['description-percentage', dp].concat(options.class);
        super(options);
        this._element.append(jQuery(`<i class="fas ${type}"></i> `));
    }
    /**
     * addValue
     * @param {JQuery|string} value
     */
    addValue(value) {
        this._element.append(value);
    }
}
exports.Caret = Caret;
