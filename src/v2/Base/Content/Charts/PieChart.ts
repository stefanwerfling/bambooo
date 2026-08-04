import {Widget, WidgetOptions} from '../../Widget';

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
export class PieChart extends Widget {

    /**
     * Height
     * @protected
     * @member {number}
     */
    protected _height: number = 350;

    /**
     * Width
     * @protected
     * @member {number}
     */
    protected _width: number = 350;

    /**
     * Constructor
     * @param {PieChartOptions} opt
     */
    public constructor(opt?: PieChartOptions) {
        let options: PieChartOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLCanvasElement>('<canvas />');

        super(options);

        if (options.height !== undefined) {
            this._height = options.height;
        }

        if (options.width !== undefined) {
            this._width = options.width;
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
            'max-height': `${this._height}px`,
            'min-width': `${this._width}px`,
            'width': `${this._width}px`,
            'max-width': `${this._width}px`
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
