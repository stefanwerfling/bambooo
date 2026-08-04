"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PieChart = void 0;
const Widget_1 = require("../../Widget");
/**
 * PieChart (a sized canvas; draw with your chart library via getContext()).
 */
class PieChart extends Widget_1.Widget {
    /**
     * Height
     * @protected
     * @member {number}
     */
    _height = 350;
    /**
     * Width
     * @protected
     * @member {number}
     */
    _width = 350;
    /**
     * Constructor
     * @param {PieChartOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<canvas />');
        super(options);
        if (options.height !== undefined) {
            this._height = options.height;
        }
        if (options.width !== undefined) {
            this._width = options.width;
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
            'max-height': `${this._height}px`,
            'min-width': `${this._width}px`,
            'width': `${this._width}px`,
            'max-width': `${this._width}px`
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
exports.PieChart = PieChart;
