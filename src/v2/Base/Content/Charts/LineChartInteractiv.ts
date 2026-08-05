import {Widget, WidgetOptions} from '../../Widget';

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
export class LineChartInteractiv extends Widget {

    /**
     * height
     * @protected
     * @member {number}
     */
    protected _height: number = 120;

    /**
     * data
     * @protected
     * @member {number[]}
     */
    protected _data: number[] = [];

    /**
     * total points
     * @protected
     * @member {number}
     */
    protected _totalPoints: number = 100;

    /**
     * plot
     * @protected
     * @member {FlotPlot|null}
     */
    protected _plot: FlotPlot|null = null;

    /**
     * Constructor
     * @param {LineChartInteractivOptions} opt
     */
    public constructor(opt?: LineChartInteractivOptions) {
        let options: LineChartInteractivOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div></div>');

        super(options);

        if (options.height !== undefined) {
            this._height = options.height;
        }

        if (options.totalPoints !== undefined) {
            this._totalPoints = options.totalPoints;
        }

        this._changeSize();

        const plot = (jQuery as unknown as {plot?: (el: JQuery, data: unknown[], options: object) => FlotPlot}).plot;

        if (typeof plot === 'function') {
            this._plot = plot(
                this._element,
                [
                    {
                        data: []
                    }
                ],
                {
                    grid: {
                        borderColor: '#f3f3f3',
                        borderWidth: 1,
                        tickColor: '#f3f3f3'
                    },
                    series: {
                        color: '#3c8dbc',
                        lines: {
                            lineWidth: 2,
                            show: true,
                            fill: true
                        }
                    },
                    yaxis: {
                        min: 0,
                        show: true
                    },
                    xaxis: {
                        min: 0,
                        show: false
                    }
                }
            );
        } else {
            console.log('LineChartInteractiv: jQuery.plot (Flot) not found!');
        }

        if (options.data !== undefined) {
            this.updateData(options.data);
        }
    }

    /**
     * Apply the size
     * @protected
     */
    protected _changeSize(): void {
        this._element.css({
            'height': `${this._height}px`
        });
    }

    /**
     * updateData
     * @param {number[]} newData
     */
    public updateData(newData: number[]): void {
        if (this._data.length > newData.length) {
            for (let i = 0; i < newData.length; i++) {
                this._data = this._data.slice(1);
            }
        }

        for (const tdata of newData) {
            this._data.push(tdata);
        }

        while (this._data.length > this._totalPoints) {
            this._data = this._data.slice(1);
        }

        const res: number[][] = [];

        for (let i = 0; i < this._data.length; ++i) {
            res.push([i, this._data[i]]);
        }

        if (this._plot !== null) {
            this._plot.setData([res]);
            this._plot.setupGrid(true);
            this._plot.draw();
        }
    }

}
