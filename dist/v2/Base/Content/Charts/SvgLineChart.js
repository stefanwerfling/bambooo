"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SvgLineChart = void 0;
const Widget_1 = require("../../Widget");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * SvgLineChart — a dependency-free SVG line chart (line + optional area, dots,
 * point labels, y-axis gridlines with a value formatter, x-axis labels and a
 * dashed reference overlay). Generalized from the per-project inline SVG charts.
 */
class SvgLineChart extends Widget_1.Widget {
    /**
     * data
     * @protected
     * @member {number[]}
     */
    _data = [];
    /**
     * options
     * @protected
     * @member {SvgLineChartOptions}
     */
    _opt;
    /**
     * padding
     * @protected
     * @member {SvgLineChartPadding}
     */
    _padding;
    /**
     * value formatter
     * @protected
     * @member {SvgLineChartFormatFn}
     */
    _format;
    /**
     * Constructor
     * @param {SvgLineChartOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['svg-line-chart'].concat(options.class);
        super(options);
        this._opt = options;
        this._padding = {
            left: options.padding?.left ?? 56,
            right: options.padding?.right ?? 16,
            top: options.padding?.top ?? 10,
            bottom: options.padding?.bottom ?? 26
        };
        this._format = options.format ?? ((value) => `${value}`);
        if (options.data !== undefined) {
            this.setData(options.data);
        }
    }
    /**
     * Set the chart data and (re)render.
     * @param {number[]} data
     */
    setData(data) {
        this._data = data;
        this._render();
    }
    /**
     * Render the SVG.
     * @protected
     */
    _render() {
        this._element.empty();
        const data = this._data;
        if (data.length === 0) {
            return;
        }
        const width = this._opt.width ?? 600;
        const height = this._opt.height ?? 180;
        const padL = this._padding.left;
        const padR = this._padding.right;
        const padT = this._padding.top;
        const padB = this._padding.bottom;
        const chartW = width - padL - padR;
        const chartH = height - padT - padB;
        const reference = this._opt.reference ?? [];
        const all = data.concat(reference);
        let max = Math.max(...all);
        let min = Math.min(...all);
        if (max === min) {
            max += Math.max(1, Math.abs(max) * 0.05);
            min -= Math.max(1, Math.abs(min) * 0.05);
        }
        const span = max - min || 1;
        const x = (i, n) => {
            return n <= 1 ? padL + chartW / 2 : padL + (i / (n - 1)) * chartW;
        };
        const y = (value) => {
            return padT + (1 - (value - min) / span) * chartH;
        };
        const color = this._opt.color ?? '#3c8dbc';
        const strokeWidth = this._opt.strokeWidth ?? 2;
        const linePts = data.map((value, i) => `${x(i, data.length).toFixed(1)},${y(value).toFixed(1)}`).join(' ');
        let svg = '';
        // y-axis gridlines + labels
        const yTicks = this._opt.yTicks ?? 3;
        if (yTicks > 0) {
            for (let t = 0; t < yTicks; t++) {
                const value = max - (t / (yTicks - 1 || 1)) * span;
                const yy = y(value);
                svg += `<line x1="${padL}" x2="${(width - padR).toFixed(1)}" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`;
                svg += `<text x="${(padL - 6).toFixed(1)}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#6c757d">${this._format(value)}</text>`;
            }
        }
        // dashed reference overlay
        if (reference.length > 0) {
            const refPts = reference.map((value, i) => `${x(i, reference.length).toFixed(1)},${y(value).toFixed(1)}`).join(' ');
            svg += `<polyline points="${refPts}" fill="none" stroke="${this._opt.referenceColor ?? '#adb5bd'}" stroke-width="1.5" stroke-dasharray="4,3"/>`;
        }
        // area fill
        if (this._opt.area) {
            const areaPts = `${x(0, data.length).toFixed(1)},${(padT + chartH).toFixed(1)} ${linePts} ${x(data.length - 1, data.length).toFixed(1)},${(padT + chartH).toFixed(1)}`;
            svg += `<polygon points="${areaPts}" fill="${this._opt.areaColor ?? 'rgba(60,141,188,0.18)'}"/>`;
        }
        // main line
        svg += `<polyline points="${linePts}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"/>`;
        // dots
        if (this._opt.dots) {
            for (let i = 0; i < data.length; i++) {
                svg += `<circle cx="${x(i, data.length).toFixed(1)}" cy="${y(data[i]).toFixed(1)}" r="3.5" fill="${color}"/>`;
            }
        }
        else if (this._opt.lastDot) {
            const i = data.length - 1;
            svg += `<circle cx="${x(i, data.length).toFixed(1)}" cy="${y(data[i]).toFixed(1)}" r="3.5" fill="${color}"/>`;
        }
        // point value labels
        if (this._opt.pointLabels) {
            for (let i = 0; i < data.length; i++) {
                svg += `<text x="${x(i, data.length).toFixed(1)}" y="${(y(data[i]) - 8).toFixed(1)}" text-anchor="middle" font-size="9" fill="#6c757d">${this._format(data[i])}</text>`;
            }
        }
        // x-axis labels
        if (this._opt.xLabels) {
            this._opt.xLabels.forEach((label, i) => {
                if (label) {
                    svg += `<text x="${x(i, data.length).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#6c757d">${UtilHtml_js_1.UtilHtml.escape(label)}</text>`;
                }
            });
        }
        this._element.html(`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%;height:auto;">${svg}</svg>`);
    }
}
exports.SvgLineChart = SvgLineChart;
