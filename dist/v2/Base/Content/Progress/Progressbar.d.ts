import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Progressbar Style
 */
export declare enum ProgressbarStyle {
    none = "",
    sm = "progress-sm",
    xs = "progress-xs",
    xxs = "progress-xxs"
}
/**
 * Progressbar Color
 */
export declare enum ProgressbarColor {
    green = "bg-green",
    blue = "bg-blue",
    red = "bg-red",
    yellow = "bg-yellow"
}
/**
 * Progressbar options
 */
export type ProgressbarOptions = WidgetOptions & {
    style?: ProgressbarStyle;
    color?: ProgressbarColor;
    label?: ComponentContent | null;
    percent?: number;
};
/**
 * Progressbar object
 */
export declare class Progressbar extends Widget {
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
    protected _labelPercent: JQuery<HTMLElement> | null;
    /**
     * Label
     * @protected
     * @member {JQuery<HTMLElement>|null}
     */
    protected _label: JQuery<HTMLElement> | null;
    /**
     * Constructor
     * @param {ProgressbarOptions} opt
     */
    constructor(opt?: ProgressbarOptions);
    /**
     * create label
     * @param {string|JQuery} label
     * @protected
     */
    protected _createLabel(label: ComponentContent): void;
    /**
     * Set percent
     * @param {number} percent
     */
    setPercent(percent: number): void;
}
