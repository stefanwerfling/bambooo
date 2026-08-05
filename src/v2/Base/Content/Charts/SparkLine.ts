import {Widget, WidgetOptions} from '../../Widget';

/**
 * A minimal interface for the global Sparkline library
 * @protected
 */
type SparklineCtor = new (element: HTMLElement, options: object) => {
    draw: (data: number[]) => void;
};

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
export class SparkLine extends Widget {

    /**
     * Height
     * @protected
     * @member {number}
     */
    protected _height: number = 70;

    /**
     * Width
     * @protected
     * @member {number}
     */
    protected _width: number = 240;

    /**
     * Data
     * @protected
     * @member {number[]}
     */
    protected _data: number[] = [];

    /**
     * Constructor
     * @param {SparkLineOptions} opt
     */
    public constructor(opt?: SparkLineOptions) {
        let options: SparkLineOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div />');

        super(options);

        if (options.height !== undefined) {
            this._height = options.height;
        }

        if (options.width !== undefined) {
            this._width = options.width;
        }

        if (options.data !== undefined) {
            for (const value of options.data) {
                this.addData(value);
            }

            this.print();
        }
    }

    /**
     * Add a data value
     * @param {number} value
     */
    public addData(value: number): void {
        this._data.push(value);
    }

    /**
     * print
     */
    public print(): void {
        const Sparkline = (window as unknown as {Sparkline?: SparklineCtor}).Sparkline;

        if (typeof Sparkline === 'function') {
            const spark = new Sparkline(this._element[0], {
                width: this._width,
                height: this._height,
                lineColor: '#92c1dc',
                endColor: '#92c1dc'
            });

            spark.draw(this._data);
        } else {
            console.log('SparkLine: Sparkline library not found!');
        }
    }

}
