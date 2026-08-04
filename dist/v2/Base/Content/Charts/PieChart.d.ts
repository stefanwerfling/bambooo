import { Widget, WidgetOptions } from '../../Widget';
/**
 * PieChart options
 */
export type PieChartOptions = WidgetOptions & {
    height?: number;
    width?: number;
};
/**
 * PieChart (a sized canvas; draw with your chart library via getContext()).
 */
export declare class PieChart extends Widget {
    /**
     * Height
     * @protected
     * @member {number}
     */
    protected _height: number;
    /**
     * Width
     * @protected
     * @member {number}
     */
    protected _width: number;
    /**
     * Constructor
     * @param {PieChartOptions} opt
     */
    constructor(opt?: PieChartOptions);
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
