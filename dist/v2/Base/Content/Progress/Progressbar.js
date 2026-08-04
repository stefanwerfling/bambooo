"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Progressbar = exports.ProgressbarColor = exports.ProgressbarStyle = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Progressbar Style
 */
var ProgressbarStyle;
(function (ProgressbarStyle) {
    ProgressbarStyle["none"] = "";
    ProgressbarStyle["sm"] = "progress-sm";
    ProgressbarStyle["xs"] = "progress-xs";
    ProgressbarStyle["xxs"] = "progress-xxs";
})(ProgressbarStyle || (exports.ProgressbarStyle = ProgressbarStyle = {}));
/**
 * Progressbar Color
 */
var ProgressbarColor;
(function (ProgressbarColor) {
    ProgressbarColor["green"] = "bg-green";
    ProgressbarColor["blue"] = "bg-blue";
    ProgressbarColor["red"] = "bg-red";
    ProgressbarColor["yellow"] = "bg-yellow";
})(ProgressbarColor || (exports.ProgressbarColor = ProgressbarColor = {}));
/**
 * Progressbar object
 */
class Progressbar extends Widget_1.Widget {
    /**
     * Progressbar div
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _progressbarDiv;
    /**
     * Label percent
     * @protected
     * @member {JQuery<HTMLElement>|null}
     */
    _labelPercent = null;
    /**
     * Label
     * @protected
     * @member {JQuery<HTMLElement>|null}
     */
    _label = null;
    /**
     * Constructor
     * @param {ProgressbarOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<span></span>');
        super(options);
        const style = options.style ?? ProgressbarStyle.sm;
        const color = options.color ?? ProgressbarColor.green;
        const progress = jQuery(`<div class="progress ${style}" />`).appendTo(this._element);
        this._progressbarDiv = jQuery(`<div class="progress-bar ${color}" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"> </div>`).appendTo(progress);
        this._progressbarDiv.css({
            width: '0%'
        });
        const label = options.label === undefined ? 'Complete' : options.label;
        if (label !== null) {
            this._createLabel(label);
        }
        if (options.percent !== undefined) {
            this.setPercent(options.percent);
        }
    }
    /**
     * create label
     * @param {string|JQuery} label
     * @protected
     */
    _createLabel(label) {
        this._labelPercent = jQuery('<small>').appendTo(this._element);
        this._labelPercent.append('0%');
        this._label = jQuery('<small>').appendTo(this._element);
        Component_1.Component.appendContentTo(this._label, label);
    }
    /**
     * Set percent
     * @param {number} percent
     */
    setPercent(percent) {
        this._progressbarDiv.attr('aria-valuenow', `${percent}`);
        this._progressbarDiv.css({
            width: `${percent}%`
        });
        if (this._labelPercent !== null) {
            this._labelPercent.empty().append(`${percent}%`);
        }
    }
}
exports.Progressbar = Progressbar;
