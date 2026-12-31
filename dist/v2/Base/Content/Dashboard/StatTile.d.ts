import { Widget, WidgetOptions } from '../../Widget';
/**
 * Trend of a StatTile: delta vs. the previous period
 */
export type StatTileTrend = {
    delta: number;
    /**
     * text after the delta, e.g. "vs. last week"
     */
    text?: string;
    /**
     * delta shown in percent
     */
    percent?: boolean;
    /**
     * which direction is good (green), default up
     */
    good?: 'up' | 'down';
};
/**
 * StatTile options
 */
export type StatTileOptions = WidgetOptions & {
    label: string;
    value?: string | number;
    /**
     * icon classes, e.g. 'fa-solid fa-gears'
     */
    icon?: string;
    /**
     * Bootstrap color of the icon / value: primary, success, danger, warning, info, secondary
     */
    color?: string;
    trend?: StatTileTrend | null;
    /**
     * small text under the value
     */
    hint?: string;
    /**
     * click on the tile (e.g. open the list behind the number)
     */
    onClick?: () => void;
};
/**
 * StatTile - KPI frame: label, big value, optional icon, trend (delta vs. previous period) and a hint; a slot below
 * hosts a chart (e.g. a jsNGraph sparkline or TrendStat). All texts are plain text.
 */
export declare class StatTile extends Widget {
    /**
     * label
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _label: JQuery<HTMLDivElement>;
    /**
     * value
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _value: JQuery<HTMLDivElement>;
    /**
     * icon
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    protected _icon: JQuery<HTMLElement>;
    /**
     * trend
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _trend: JQuery<HTMLDivElement>;
    /**
     * hint
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _hint: JQuery<HTMLDivElement>;
    /**
     * slot for a chart
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _slot: JQuery<HTMLDivElement>;
    /**
     * color
     * @protected
     * @member {string}
     */
    protected _color: string;
    /**
     * Constructor
     * @param {StatTileOptions} opt
     */
    constructor(opt: StatTileOptions);
    /**
     * Set the label
     * @param {string} label
     */
    setLabel(label: string): void;
    /**
     * Set the value
     * @param {string|number} value
     */
    setValue(value: string | number): void;
    /**
     * Set the value color (Bootstrap color name, '' = default text)
     * @param {string} color
     */
    setValueColor(color: string): void;
    /**
     * Set the icon ('' hides it)
     * @param {string} icon
     */
    setIcon(icon: string): void;
    /**
     * Set the hint
     * @param {string} hint
     */
    setHint(hint: string): void;
    /**
     * Set the trend (null hides it)
     * @param {StatTileTrend|null} trend
     */
    setTrend(trend: StatTileTrend | null): void;
    /**
     * Return the slot for a chart
     * @returns {JQuery<HTMLDivElement>}
     */
    getSlot(): JQuery<HTMLDivElement>;
}
