"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineChartInteractiv = void 0;
const Widget_1 = require("../../Widget");
/**
 * LineChartInteractiv (uses the global jQuery.plot / Flot library)
 */
class LineChartInteractiv extends Widget_1.Widget {
    /**
     * height
     * @protected
     * @member {number}
     */
    _height = 120;
    /**
     * data
     * @protected
     * @member {number[]}
     */
    _data = [];
    /**
     * total points
     * @protected
     * @member {number}
     */
    _totalPoints = 100;
    /**
     * plot
     * @protected
     * @member {FlotPlot|null}
     */
    _plot = null;
    /**
     * Constructor
     * @param {LineChartInteractivOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div></div>');
        super(options);
        if (options.height !== undefined) {
            this._height = options.height;
        }
        if (options.totalPoints !== undefined) {
            this._totalPoints = options.totalPoints;
        }
        this._changeSize();
        const plot = jQuery.plot;
        if (typeof plot === 'function') {
            this._plot = plot(this._element, [
                {
                    data: []
                }
            ], {
                grid: {
                    borderColor: '#f3f3f3',
                    borderWidth: 1,
                    tickColor: '#f3f3f3'
                },
                series: {
                    color: '#3c8dbc',
                    lines: {
                        lineWidth: 2,
                        show: true,
                        fill: true
                    }
                },
                yaxis: {
                    min: 0,
                    show: true
                },
                xaxis: {
                    min: 0,
                    show: false
                }
            });
        }
        else {
            console.log('LineChartInteractiv: jQuery.plot (Flot) not found!');
        }
        if (options.data !== undefined) {
            this.updateData(options.data);
        }
    }
    /**
     * Apply the size
     * @protected
     */
    _changeSize() {
        this._element.css({
            'height': `${this._height}px`
        });
    }
    /**
     * updateData
     * @param {number[]} newData
     */
    updateData(newData) {
        if (this._data.length > newData.length) {
            for (let i = 0; i < newData.length; i++) {
                this._data = this._data.slice(1);
            }
        }
        for (const tdata of newData) {
            this._data.push(tdata);
        }
        while (this._data.length > this._totalPoints) {
            this._data = this._data.slice(1);
        }
        const res = [];
        for (let i = 0; i < this._data.length; ++i) {
            res.push([i, this._data[i]]);
        }
        if (this._plot !== null) {
            this._plot.setData([res]);
            this._plot.setupGrid(true);
            this._plot.draw();
        }
    }
}
exports.LineChartInteractiv = LineChartInteractiv;
