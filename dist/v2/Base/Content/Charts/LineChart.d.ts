import { Widget, WidgetOptions } from '../../Widget';
/**
 * LineChart options
 */
export type LineChartOptions = WidgetOptions & {
    height?: number;
};
/**
 * LineChart (a sized canvas; draw with your chart library via getContext()).
 */
export declare class LineChart extends Widget {
    /**
     * Height
     * @protected
     * @member {number}
     */
    protected _height: number;
    /**
     * Constructor
     * @param {LineChartOptions} opt
     */
    constructor(opt?: LineChartOptions);
    /**
     * Apply the canvas size
     * @protected
     */
    protected _changeCanvasSize(): void;
    /**
     * Return the 2D drawing context
     * @returns {CanvasRenderingContext2D|null}
     */
    getContext(): CanvasRenderingContext2D | null;
}
