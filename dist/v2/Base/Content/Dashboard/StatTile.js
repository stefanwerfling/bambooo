"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatTile = void 0;
const Widget_1 = require("../../Widget");
/**
 * StatTile - KPI frame: label, big value, optional icon, trend (delta vs. previous period) and a hint; a slot below
 * hosts a chart (e.g. a jsNGraph sparkline or TrendStat). All texts are plain text.
 */
class StatTile extends Widget_1.Widget {
    /**
     * label
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _label;
    /**
     * value
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _value;
    /**
     * icon
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    _icon;
    /**
     * trend
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _trend;
    /**
     * hint
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _hint;
    /**
     * slot for a chart
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _slot;
    /**
     * color
     * @protected
     * @member {string}
     */
    _color;
    /**
     * Constructor
     * @param {StatTileOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<div/>');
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
        this._label = jQuery('<div class="text-body-secondary small text-uppercase fw-semibold" />').appendTo(head);
        this._icon = jQuery('<i aria-hidden="true" />').appendTo(head);
        this._value = jQuery('<div class="fs-2 fw-semibold lh-1" />').appendTo(body);
        this._trend = jQuery('<div class="small" />').appendTo(body);
        this._hint = jQuery('<div class="small text-body-secondary" />').appendTo(body);
        this._slot = jQuery('<div class="bambooo-stat-tile-slot mt-auto pt-2" />').appendTo(body);
        this.setLabel(options.label);
        this.setValue(options.value ?? '–');
        this.setIcon(options.icon ?? '');
        this.setTrend(options.trend ?? null);
        this.setHint(options.hint ?? '');
        if (options.onClick !== undefined) {
            const click = options.onClick;
            this._element.css('cursor', 'pointer').attr('role', 'button').attr('tabindex', '0');
            this._element.on('click', () => {
                click();
            });
            this._element.on('keydown', (e) => {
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
    setLabel(label) {
        this._label.text(label);
    }
    /**
     * Set the value
     * @param {string|number} value
     */
    setValue(value) {
        this._value.text(typeof value === 'number' ? value.toLocaleString() : value);
    }
    /**
     * Set the value color (Bootstrap color name, '' = default text)
     * @param {string} color
     */
    setValueColor(color) {
        this._value.removeClass((_i, cls) => cls.split(' ').filter((c) => c.startsWith('text-')).join(' '));
        if (color !== '') {
            this._value.addClass(`text-${color}`);
        }
    }
    /**
     * Set the icon ('' hides it)
     * @param {string} icon
     */
    setIcon(icon) {
        this._icon.attr('class', icon === '' ? '' : `${icon} fa-lg text-${this._color} opacity-75`).toggle(icon !== '');
    }
    /**
     * Set the hint
     * @param {string} hint
     */
    setHint(hint) {
        this._hint.text(hint).toggle(hint !== '');
    }
    /**
     * Set the trend (null hides it)
     * @param {StatTileTrend|null} trend
     */
    setTrend(trend) {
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
    getSlot() {
        return this._slot;
    }
}
exports.StatTile = StatTile;
