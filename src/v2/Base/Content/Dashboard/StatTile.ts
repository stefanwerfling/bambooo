import {Widget, WidgetOptions} from '../../Widget';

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
    good?: 'up'|'down';
};

/**
 * StatTile options
 */
export type StatTileOptions = WidgetOptions & {
    label: string;
    value?: string|number;

    /**
     * icon classes, e.g. 'fa-solid fa-gears'
     */
    icon?: string;

    /**
     * Bootstrap color of the icon / value: primary, success, danger, warning, info, secondary
     */
    color?: string;
    trend?: StatTileTrend|null;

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
export class StatTile extends Widget {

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
    public constructor(opt: StatTileOptions) {
        const options: StatTileOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-stat-tile', 'card', 'h-100', 'mb-0'].concat(options.class);

        super(options);

        this._color = options.color ?? 'primary';

        const body = jQuery('<div class="card-body d-flex flex-column gap-1" />').appendTo(this._element);
        const head = jQuery('<div class="d-flex justify-content-between align-items-start gap-2" />').appendTo(body);

        this._label = jQuery<HTMLDivElement>('<div class="text-body-secondary small text-uppercase fw-semibold" />').appendTo(head);
        this._icon = jQuery<HTMLElement>('<i aria-hidden="true" />').appendTo(head);
        this._value = jQuery<HTMLDivElement>('<div class="fs-2 fw-semibold lh-1" />').appendTo(body);
        this._trend = jQuery<HTMLDivElement>('<div class="small" />').appendTo(body);
        this._hint = jQuery<HTMLDivElement>('<div class="small text-body-secondary" />').appendTo(body);
        this._slot = jQuery<HTMLDivElement>('<div class="bambooo-stat-tile-slot mt-auto pt-2" />').appendTo(body);

        this.setLabel(options.label);
        this.setValue(options.value ?? '–');
        this.setIcon(options.icon ?? '');
        this.setTrend(options.trend ?? null);
        this.setHint(options.hint ?? '');

        if (options.onClick !== undefined) {
            const click = options.onClick;

            this._element.css('cursor', 'pointer').attr('role', 'button').attr('tabindex', '0');
            this._element.on('click', (): void => {
                click();
            });
            this._element.on('keydown', (e: JQuery.KeyDownEvent): void => {
                if (e.key === 'Enter') {
                    click();
                }
            });
        }
    }

    /**
     * Set the label
     * @param {string} label
     */
    public setLabel(label: string): void {
        this._label.text(label);
    }

    /**
     * Set the value
     * @param {string|number} value
     */
    public setValue(value: string|number): void {
        this._value.text(typeof value === 'number' ? value.toLocaleString() : value);
    }

    /**
     * Set the value color (Bootstrap color name, '' = default text)
     * @param {string} color
     */
    public setValueColor(color: string): void {
        this._value.removeClass((_i: number, cls: string): string => cls.split(' ').filter((c: string): boolean => c.startsWith('text-')).join(' '));

        if (color !== '') {
            this._value.addClass(`text-${color}`);
        }
    }

    /**
     * Set the icon ('' hides it)
     * @param {string} icon
     */
    public setIcon(icon: string): void {
        this._icon.attr('class', icon === '' ? '' : `${icon} fa-lg text-${this._color} opacity-75`).toggle(icon !== '');
    }

    /**
     * Set the hint
     * @param {string} hint
     */
    public setHint(hint: string): void {
        this._hint.text(hint).toggle(hint !== '');
    }

    /**
     * Set the trend (null hides it)
     * @param {StatTileTrend|null} trend
     */
    public setTrend(trend: StatTileTrend|null): void {
        this._trend.empty().toggle(trend !== null);

        if (trend === null) {
            return;
        }

        const up = trend.delta > 0;
        const flat = trend.delta === 0;
        const good = flat ? null : (trend.good ?? 'up') === 'up' ? up : !up;
        const arrow = flat ? 'fa-solid fa-minus' : up ? 'fa-solid fa-arrow-trend-up' : 'fa-solid fa-arrow-trend-down';
        const value = `${up ? '+' : ''}${trend.percent === true ? `${Math.round(trend.delta * 10) / 10}%` : trend.delta.toLocaleString()}`;

        jQuery('<span class="fw-semibold" />')
        .addClass(good === null ? 'text-body-secondary' : good ? 'text-success' : 'text-danger')
        .append(jQuery('<i class="me-1" aria-hidden="true" />').addClass(arrow), jQuery('<span />').text(value))
        .appendTo(this._trend);

        if (trend.text !== undefined && trend.text !== '') {
            jQuery('<span class="text-body-secondary ms-1" />').text(trend.text).appendTo(this._trend);
        }
    }

    /**
     * Return the slot for a chart
     * @returns {JQuery<HTMLDivElement>}
     */
    public getSlot(): JQuery<HTMLDivElement> {
        return this._slot;
    }

}
