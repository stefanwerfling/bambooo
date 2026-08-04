import {Widget, WidgetOptions} from '../../Widget';

/**
 * LineChart options
 */
export type LineChartOptions = WidgetOptions & {
    height?: number;
};

/**
 * LineChart (a sized canvas; draw with your chart library via getContext()).
 */
export class LineChart extends Widget {

    /**
     * Height
     * @protected
     * @member {number}
     */
    protected _height: number = 250;

    /**
     * Constructor
     * @param {LineChartOptions} opt
     */
    public constructor(opt?: LineChartOptions) {
        let options: LineChartOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLCanvasElement>('<canvas style="max-width: 100%;" />');

        super(options);

        if (options.height !== undefined) {
            this._height = options.height;
        }

        this._changeCanvasSize();
    }

    /**
     * Apply the canvas size
     * @protected
     */
    protected _changeCanvasSize(): void {
        this._element.css({
            'min-height': `${this._height}px`,
            'height': `${this._height}px`,
            'max-height': `${this._height}px`
        });
    }

    /**
     * Return the 2D drawing context
     * @returns {CanvasRenderingContext2D|null}
     */
    public getContext(): CanvasRenderingContext2D|null {
        const canvas = this._element.get(0) as HTMLCanvasElement|undefined;

        return canvas?.getContext('2d') ?? null;
    }

}
