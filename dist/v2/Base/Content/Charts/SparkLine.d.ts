import { Widget, WidgetOptions } from '../../Widget';
/**
 * SparkLine options
 */
export type SparkLineOptions = WidgetOptions & {
    height?: number;
    width?: number;
    /**
     * Initial data values
     * @member {number[]}
     */
    data?: number[];
};
/**
 * SparkLine (uses the global Sparkline library)
 */
export declare class SparkLine extends Widget {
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
     * Data
     * @protected
     * @member {number[]}
     */
    protected _data: number[];
    /**
     * Constructor
     * @param {SparkLineOptions} opt
     */
    constructor(opt?: SparkLineOptions);
    /**
     * Add a data value
     * @param {number} value
     */
    addData(value: number): void;
    /**
     * print
     */
    print(): void;
}
