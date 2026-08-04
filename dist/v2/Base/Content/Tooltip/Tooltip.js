"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tooltip = void 0;
const Widget_1 = require("../../Widget");
/**
 * Tooltip
 * read more https://getbootstrap.com/docs/5.3/components/tooltips/
 */
class Tooltip extends Widget_1.Widget {
    /**
     * Constructor
     * @param {TooltipOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        // Bootstrap 5 uses the data-bs-* namespace.
        options.element = jQuery('<div class="d-inline-block" tabindex="0" data-bs-toggle="tooltip" title=""/>');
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
    /**
     * init - initialize all tooltips on the page (Bootstrap 5)
     */
    static init() {
        const bs = window.bootstrap;
        if (bs?.Tooltip) {
            document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
                bs.Tooltip.getOrCreateInstance(el);
            });
        }
    }
}
exports.Tooltip = Tooltip;
