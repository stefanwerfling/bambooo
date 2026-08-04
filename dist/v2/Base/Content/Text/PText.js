"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PText = exports.PTextType = void 0;
const Widget_1 = require("../../Widget");
const Text_1 = require("./Text");
/**
 * PTextType
 */
var PTextType;
(function (PTextType) {
    PTextType["success"] = "text-success";
    PTextType["info"] = "text-info";
    PTextType["primary"] = "text-primary";
    PTextType["danger"] = "text-danger";
    PTextType["warning"] = "text-warning";
    PTextType["muted"] = "text-muted";
})(PTextType || (exports.PTextType = PTextType = {}));
/**
 * PText object
 */
class PText extends Widget_1.Widget {
    /**
     * Constructor
     * @param {PTextOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<p/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const type = options.type ?? PTextType.muted;
        const align = options.align ?? Text_1.TextAlignment.none;
        const classes = [type];
        if (align !== Text_1.TextAlignment.none) {
            classes.push(align);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
    /**
     * Add value
     * @param {Widget|JQuery|string} value
     */
    addValue(value) {
        if (typeof value === 'string') {
            this.addText(value);
        }
        else {
            this.addComponent(value);
        }
    }
    /**
     * Add a text
     * @param {string} text
     */
    addText(text) {
        this._element.append(text);
    }
    /**
     * Add component
     * @param {Widget|JQuery} component
     */
    addComponent(component) {
        this.append(component);
    }
}
exports.PText = PText;
