"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TooltipInfo = void 0;
const Widget_1 = require("../../Widget");
/**
 * TooltipInfo (info icon with a tooltip)
 */
class TooltipInfo extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TooltipInfoOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        // Bootstrap 5 uses the data-bs-* namespace.
        options.element = jQuery('<i class="fa fa-info-circle text-blue" data-bs-toggle="tooltip" data-bs-html="true"></i>');
        super(options);
        if (options.text !== undefined) {
            this.setTooltipText(options.text);
        }
    }
    /**
     * setTooltipText
     * @param {string} tooltipText
     */
    setTooltipText(tooltipText) {
        this._element.attr('title', tooltipText);
        this._element.attr('data-bs-title', tooltipText);
    }
}
exports.TooltipInfo = TooltipInfo;
