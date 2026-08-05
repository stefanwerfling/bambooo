"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SparkLine = void 0;
const Widget_1 = require("../../Widget");
/**
 * SparkLine (uses the global Sparkline library)
 */
class SparkLine extends Widget_1.Widget {
    /**
     * Height
     * @protected
     * @member {number}
     */
    _height = 70;
    /**
     * Width
     * @protected
     * @member {number}
     */
    _width = 240;
    /**
     * Data
     * @protected
     * @member {number[]}
     */
    _data = [];
    /**
     * Constructor
     * @param {SparkLineOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div />');
        super(options);
        if (options.height !== undefined) {
            this._height = options.height;
        }
        if (options.width !== undefined) {
            this._width = options.width;
        }
        if (options.data !== undefined) {
            for (const value of options.data) {
                this.addData(value);
            }
            this.print();
        }
    }
    /**
     * Add a data value
     * @param {number} value
     */
    addData(value) {
        this._data.push(value);
    }
    /**
     * print
     */
    print() {
        const Sparkline = window.Sparkline;
        if (typeof Sparkline === 'function') {
            const spark = new Sparkline(this._element[0], {
                width: this._width,
                height: this._height,
                lineColor: '#92c1dc',
                endColor: '#92c1dc'
            });
            spark.draw(this._data);
        }
        else {
            console.log('SparkLine: Sparkline library not found!');
        }
    }
}
exports.SparkLine = SparkLine;
