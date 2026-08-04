"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Circle = exports.CircleColor = void 0;
const Widget_1 = require("../../Widget");
/**
 * CircleColor
 */
var CircleColor;
(function (CircleColor) {
    CircleColor["green"] = "text-green";
    CircleColor["blue"] = "text-blue";
    CircleColor["purple"] = "text-purple";
    CircleColor["red"] = "text-red";
    CircleColor["orange"] = "text-orange";
    CircleColor["yellow"] = "text-yellow";
    CircleColor["gray"] = "text-gray";
})(CircleColor || (exports.CircleColor = CircleColor = {}));
/**
 * Circle object
 */
class Circle extends Widget_1.Widget {
    /**
     * Constructor
     * @param {CircleOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<i/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const classes = ['fas', 'fa-circle', 'fa-1x'];
        if (options.color !== undefined) {
            classes.push(options.color);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
}
exports.Circle = Circle;
