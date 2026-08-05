import { Widget, WidgetOptions } from '../../Widget';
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
    xLabels?: (string | null)[];
    reference?: number[];
    referenceColor?: string;
    data?: number[];
};
/**
 * SvgLineChart — a dependency-free SVG line chart (line + optional area, dots,
 * point labels, y-axis gridlines with a value formatter, x-axis labels and a
 * dashed reference overlay). Generalized from the per-project inline SVG charts.
 */
export declare class SvgLineChart extends Widget {
    /**
     * data
     * @protected
     * @member {number[]}
     */
    protected _data: number[];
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
    constructor(opt?: SvgLineChartOptions);
    /**
     * Set the chart data and (re)render.
     * @param {number[]} data
     */
    setData(data: number[]): void;
    /**
     * Render the SVG.
     * @protected
     */
    protected _render(): void;
}
