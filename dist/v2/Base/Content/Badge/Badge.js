"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Badge = exports.BadgeType = void 0;
const Widget_1 = require("../../Widget");
/**
 * BadgeType
 */
var BadgeType;
(function (BadgeType) {
    // Bootstrap 5 `.text-bg-*` helpers — they set the background AND an
    // automatically contrasting text colour (dark on warning/info/light,
    // white on the rest). The Bootstrap 4 `.badge-*` classes were dropped
    // in BS5 and rendered as white text on a transparent background.
    BadgeType["success"] = "text-bg-success";
    BadgeType["warning"] = "text-bg-warning";
    BadgeType["danger"] = "text-bg-danger";
    BadgeType["info"] = "text-bg-info";
    BadgeType["primary"] = "text-bg-primary";
    BadgeType["secondary"] = "text-bg-secondary";
    BadgeType["light"] = "text-bg-light";
    BadgeType["dark"] = "text-bg-dark";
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
