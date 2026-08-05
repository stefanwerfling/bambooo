import { Widget, WidgetOptions } from '../../Widget';
/**
 * A minimal interface for the global jQuery.plot (Flot) library
 * @protected
 */
type FlotPlot = {
    setData: (data: unknown[]) => void;
    setupGrid: (autoScale?: boolean) => void;
    draw: () => void;
};
/**
 * LineChartInteractiv options
 */
export type LineChartInteractivOptions = WidgetOptions & {
    height?: number;
    totalPoints?: number;
    /**
     * Initial data series
     * @member {number[]}
     */
    data?: number[];
};
/**
 * LineChartInteractiv (uses the global jQuery.plot / Flot library)
 */
export declare class LineChartInteractiv extends Widget {
    /**
     * height
     * @protected
     * @member {number}
     */
    protected _height: number;
    /**
     * data
     * @protected
     * @member {number[]}
     */
    protected _data: number[];
    /**
     * total points
     * @protected
     * @member {number}
     */
    protected _totalPoints: number;
    /**
     * plot
     * @protected
     * @member {FlotPlot|null}
     */
    protected _plot: FlotPlot | null;
    /**
     * Constructor
     * @param {LineChartInteractivOptions} opt
     */
    constructor(opt?: LineChartInteractivOptions);
    /**
     * Apply the size
     * @protected
     */
    protected _changeSize(): void;
    /**
     * updateData
     * @param {number[]} newData
     */
    updateData(newData: number[]): void;
}
export {};
