import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Progressbar Style
 */
export enum ProgressbarStyle {
    none = '',
    sm = 'progress-sm',
    xs = 'progress-xs',
    xxs = 'progress-xxs'
}

/**
 * Progressbar Color
 */
export enum ProgressbarColor {
    green = 'bg-green',
    blue = 'bg-blue',
    red = 'bg-red',
    yellow = 'bg-yellow',
}

/**
 * Progressbar options
 */
export type ProgressbarOptions = WidgetOptions & {
    style?: ProgressbarStyle;
    color?: ProgressbarColor;
    label?: ComponentContent|null;
    percent?: number;
};

/**
 * Progressbar object
 */
export class Progressbar extends Widget {

    /**
     * Progressbar div
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _progressbarDiv: JQuery<HTMLDivElement>;

    /**
     * Label percent
     * @protected
     * @member {JQuery<HTMLElement>|null}
     */
    protected _labelPercent: JQuery<HTMLElement>|null = null;

    /**
     * Label
     * @protected
     * @member {JQuery<HTMLElement>|null}
     */
    protected _label: JQuery<HTMLElement>|null = null;

    /**
     * Constructor
     * @param {ProgressbarOptions} opt
     */
    public constructor(opt?: ProgressbarOptions) {
        let options: ProgressbarOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLSpanElement>('<span></span>');

        super(options);

        const style = options.style ?? ProgressbarStyle.sm;
        const color = options.color ?? ProgressbarColor.green;

        const progress = jQuery(`<div class="progress ${style}" />`).appendTo(this._element);
        this._progressbarDiv = jQuery<HTMLDivElement>(`<div class="progress-bar ${color}" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"> </div>`).appendTo(progress);
        this._progressbarDiv.css({
            width: '0%'
        });

        const label = options.label === undefined ? 'Complete' : options.label;

        if (label !== null) {
            this._createLabel(label);
        }

        if (options.percent !== undefined) {
            this.setPercent(options.percent);
        }
    }

    /**
     * create label
     * @param {string|JQuery} label
     * @protected
     */
    protected _createLabel(label: ComponentContent): void {
        this._labelPercent = jQuery<HTMLElement>('<small>').appendTo(this._element);
        this._labelPercent.append('0%');

        this._label = jQuery<HTMLElement>('<small>').appendTo(this._element);
        Component.appendContentTo(this._label, label);
    }

    /**
     * Set percent
     * @param {number} percent
     */
    public setPercent(percent: number): void {
        this._progressbarDiv.attr('aria-valuenow', `${percent}`);
        this._progressbarDiv.css({
            width: `${percent}%`
        });

        if (this._labelPercent !== null) {
            this._labelPercent.empty().append(`${percent}%`);
        }
    }

}
