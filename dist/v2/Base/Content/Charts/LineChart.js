"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineChart = void 0;
const Widget_1 = require("../../Widget");
/**
 * LineChart (a sized canvas; draw with your chart library via getContext()).
 */
class LineChart extends Widget_1.Widget {
    /**
     * Height
     * @protected
     * @member {number}
     */
    _height = 250;
    /**
     * Constructor
     * @param {LineChartOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<canvas style="max-width: 100%;" />');
        super(options);
        if (options.height !== undefined) {
            this._height = options.height;
        }
        this._changeCanvasSize();
    }
    /**
     * Apply the canvas size
     * @protected
     */
    _changeCanvasSize() {
        this._element.css({
            'min-height': `${this._height}px`,
            'height': `${this._height}px`,
            'max-height': `${this._height}px`
        });
    }
    /**
     * Return the 2D drawing context
     * @returns {CanvasRenderingContext2D|null}
     */
    getContext() {
        const canvas = this._element.get(0);
        return canvas?.getContext('2d') ?? null;
    }
}
exports.LineChart = LineChart;
