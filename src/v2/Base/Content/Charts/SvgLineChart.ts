import {Widget, WidgetOptions} from '../../Widget';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * Padding around the chart plot area
 */
export type SvgLineChartPadding = {
    left: number;
    right: number;
    top: number;
    bottom: number;
};

/**
 * Value formatter (y-axis labels + point labels)
 */
export type SvgLineChartFormatFn = (value: number) => string;

/**
 * SvgLineChart options
 */
export type SvgLineChartOptions = WidgetOptions & {
    width?: number;
    height?: number;
    padding?: Partial<SvgLineChartPadding>;
    color?: string;
    strokeWidth?: number;
    area?: boolean;
    areaColor?: string;
    dots?: boolean;
    lastDot?: boolean;
    pointLabels?: boolean;
    format?: SvgLineChartFormatFn;
    yTicks?: number;
    xLabels?: (string|null)[];
    reference?: number[];
    referenceColor?: string;
    data?: number[];
};

/**
 * SvgLineChart — a dependency-free SVG line chart (line + optional area, dots,
 * point labels, y-axis gridlines with a value formatter, x-axis labels and a
 * dashed reference overlay). Generalized from the per-project inline SVG charts.
 */
export class SvgLineChart extends Widget {

    /**
     * data
     * @protected
     * @member {number[]}
     */
    protected _data: number[] = [];

    /**
     * options
     * @protected
     * @member {SvgLineChartOptions}
     */
    protected _opt: SvgLineChartOptions;

    /**
     * padding
     * @protected
     * @member {SvgLineChartPadding}
     */
    protected _padding: SvgLineChartPadding;

    /**
     * value formatter
     * @protected
     * @member {SvgLineChartFormatFn}
     */
    protected _format: SvgLineChartFormatFn;

    /**
     * Constructor
     * @param {SvgLineChartOptions} opt
     */
    public constructor(opt?: SvgLineChartOptions) {
        let options: SvgLineChartOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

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
        this._format = options.format ?? ((value): string => `${value}`);

        if (options.data !== undefined) {
            this.setData(options.data);
        }
    }

    /**
     * Set the chart data and (re)render.
     * @param {number[]} data
     */
    public setData(data: number[]): void {
        this._data = data;
        this._render();
    }

    /**
     * Render the SVG.
     * @protected
     */
    protected _render(): void {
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

        const x = (i: number, n: number): number => {
            return n <= 1 ? padL + chartW / 2 : padL + (i / (n - 1)) * chartW;
        };

        const y = (value: number): number => {
            return padT + (1 - (value - min) / span) * chartH;
        };

        const color = this._opt.color ?? '#3c8dbc';
        const strokeWidth = this._opt.strokeWidth ?? 2;
        const linePts = data.map((value, i): string => `${x(i, data.length).toFixed(1)},${y(value).toFixed(1)}`).join(' ');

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
            const refPts = reference.map((value, i): string => `${x(i, reference.length).toFixed(1)},${y(value).toFixed(1)}`).join(' ');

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
        } else if (this._opt.lastDot) {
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
            this._opt.xLabels.forEach((label, i): void => {
                if (label) {
                    svg += `<text x="${x(i, data.length).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#6c757d">${UtilHtml.escape(label)}</text>`;
                }
            });
        }

        this._element.html(`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%;height:auto;">${svg}</svg>`);
    }

}
