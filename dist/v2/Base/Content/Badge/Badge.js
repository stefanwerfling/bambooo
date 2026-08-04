"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Badge = exports.BadgeType = void 0;
const Widget_1 = require("../../Widget");
/**
 * BadgeType
 */
var BadgeType;
(function (BadgeType) {
    BadgeType["success"] = "badge-success";
    BadgeType["warning"] = "badge-warning";
    BadgeType["danger"] = "badge-danger";
    BadgeType["info"] = "badge-info";
    BadgeType["primary"] = "badge-primary";
    BadgeType["secondary"] = "badge-secondary";
    BadgeType["light"] = "badge-light";
    BadgeType["dark"] = "badge-dark";
    BadgeType["purple"] = "bg-purple";
    BadgeType["color_cream_red"] = "#DE3163";
    BadgeType["color_cream_rorange"] = "#FF7F50";
    BadgeType["color_cream_orange"] = "#FFBF00";
    BadgeType["color_cream_yellow"] = "#DFFF00";
    BadgeType["color_cream_green"] = "#9FE2BF";
    BadgeType["color_cream_bgreen"] = "#40E0D0";
    BadgeType["color_cream_blue"] = "#6495ED";
    BadgeType["color_cream_purpel"] = "#CCCCFF";
})(BadgeType || (exports.BadgeType = BadgeType = {}));
/**
 * Badge object
 */
class Badge extends Widget_1.Widget {
    /**
     * Constructor
     * @param {BadgeOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<span/>');
        const type = options.type ?? BadgeType.success;
        let color = options.color;
        if (color === undefined && type.indexOf('#') !== -1) {
            color = type;
        }
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const classes = ['badge'];
        if (color === undefined) {
            classes.push(type);
        }
        options.class = classes.concat(options.class);
        super(options);
        if (options.text !== undefined) {
            this.setText(options.text);
        }
        if (color !== undefined) {
            this.setColor(color);
        }
    }
    /**
     * Set the badge text
     * @param {string} text
     */
    setText(text) {
        this._element.text(text);
    }
    /**
     * Return the badge text
     * @returns {string}
     */
    getText() {
        return this._element.text();
    }
    /**
     * Set the background color
     * @param {string} color
     */
    setColor(color) {
        this._element.css({
            background: color
        });
    }
}
exports.Badge = Badge;
