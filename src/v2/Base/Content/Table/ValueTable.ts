import {Lang} from '../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Texts of a ValueTable
 */
export type ValueTableTexts = {

    /**
     * column titles, default 'Name' / 'Value'
     */
    name?: string;
    value?: string;

    /**
     * shown for an empty object, default 'No values.'
     */
    empty?: string;

    /**
     * yes / no for booleans
     */
    yes?: string;
    no?: string;

    /**
     * '%d items' of a list, '%d more' after the row limit
     */
    items?: string;
    more?: string;
};

/**
 * ValueTable options
 */
export type ValueTableOptions = WidgetOptions & {
    value?: unknown;

    /**
     * label of a top-level key (null: the key)
     */
    labelFn?: (path: string) => string|null;

    /**
     * rows at most, default 500
     */
    maxRows?: number;

    /**
     * nesting shown as rows, deeper values as JSON text, default 6
     */
    maxDepth?: number;
    texts?: ValueTableTexts;
};

/**
 * ValueTable - shows data (params, results) as a readable two column table instead of JSON: nested objects and
 * lists as indented rows, values by type (text, number, yes / no, empty, date-like strings unchanged).
 */
export class ValueTable extends Widget {

    /**
     * table body
     * @protected
     * @member {JQuery}
     */
    protected _tbody: JQuery;

    /**
     * options
     * @protected
     * @member {ValueTableOptions}
     */
    protected _options: ValueTableOptions;

    /**
     * rows written
     * @protected
     * @member {number}
     */
    protected _rows: number = 0;

    /**
     * rows left out
     * @protected
     * @member {number}
     */
    protected _skipped: number = 0;

    /**
     * Constructor
     * @param {ValueTableOptions} opt
     */
    public constructor(opt?: ValueTableOptions) {
        const options: ValueTableOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div class="table-responsive"/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-value-table'].concat(options.class);

        super(options);

        this._options = options;

        const table = jQuery('<table class="table table-sm align-top mb-0"/>').appendTo(this._element);
        const head = jQuery('<tr/>').appendTo(jQuery('<thead/>').appendTo(table));

        jQuery('<th style="width:35%"/>').text(options.texts?.name ?? Lang.t('Name')).appendTo(head);
        jQuery('<th/>').text(options.texts?.value ?? Lang.t('Value')).appendTo(head);

        this._tbody = jQuery('<tbody/>').appendTo(table);
        this.setValue(options.value);
    }

    /**
     * Set the value
     * @param {unknown} value
     */
    public setValue(value: unknown): void {
        this._tbody.empty();
        this._rows = 0;
        this._skipped = 0;

        if (ValueTable._isObject(value) && Object.keys(value).length > 0) {
            this._object(value, '', 0);
        } else if (Array.isArray(value) && value.length > 0) {
            this._list(value, '', 0);
        } else if (value !== undefined && value !== null && !ValueTable._isObject(value) && !Array.isArray(value)) {
            this._row('', '', value, 0, false);
        } else {
            jQuery('<tr/>').append(jQuery('<td colspan="2" class="text-body-secondary"/>').text(this._options.texts?.empty ?? Lang.t('No values.'))).appendTo(this._tbody);
        }

        if (this._skipped > 0) {
            jQuery('<tr/>').append(jQuery('<td colspan="2" class="text-body-secondary small"/>')
            .text((this._options.texts?.more ?? Lang.t('%d more')).replace('%d', `${this._skipped}`))).appendTo(this._tbody);
        }
    }

    /**
     * Plain object
     * @param {unknown} value
     * @returns {boolean}
     * @protected
     */
    protected static _isObject(value: unknown): value is Record<string, unknown> {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    }

    /**
     * Rows of an object
     * @param {Record<string, unknown>} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    protected _object(value: Record<string, unknown>, prefix: string, depth: number): void {
        for (const [key, item] of Object.entries(value)) {
            const path = prefix === '' ? key : `${prefix}.${key}`;
            const label = depth === 0 ? this._options.labelFn?.(path) ?? null : null;

            this._entry(label ?? key, path, item, depth);
        }
    }

    /**
     * Rows of a list
     * @param {unknown[]} value
     * @param {string} prefix
     * @param {number} depth
     * @protected
     */
    protected _list(value: unknown[], prefix: string, depth: number): void {
        value.forEach((item: unknown, index: number): void => {
            this._entry(`${index + 1}.`, `${prefix}[${index}]`, item, depth);
        });
    }

    /**
     * Row of a key and its children
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @protected
     */
    protected _entry(name: string, path: string, value: unknown, depth: number): void {
        const maxDepth = this._options.maxDepth ?? 6;
        const nested = (ValueTable._isObject(value) && Object.keys(value).length > 0) || (Array.isArray(value) && value.some((v: unknown): boolean => typeof v === 'object' && v !== null));

        if (!nested || depth >= maxDepth) {
            this._row(name, path, value, depth, false);
            return;
        }

        this._row(name, path, value, depth, true);

        if (Array.isArray(value)) {
            this._list(value, path, depth + 1);
        } else {
            this._object(value as Record<string, unknown>, path, depth + 1);
        }
    }

    /**
     * One row
     * @param {string} name
     * @param {string} path
     * @param {unknown} value
     * @param {number} depth
     * @param {boolean} group the value follows as rows
     * @protected
     */
    protected _row(name: string, path: string, value: unknown, depth: number, group: boolean): void {
        if (this._rows >= (this._options.maxRows ?? 500)) {
            this._skipped++;
            return;
        }

        this._rows++;

        const tr = jQuery('<tr/>').appendTo(this._tbody);
        const key = jQuery('<td class="text-nowrap"/>').css('padding-left', `${0.25 + (depth * 1.1)}rem`).attr('title', path).appendTo(tr);

        if (group) {
            key.addClass('fw-semibold');
        }

        key.text(name);

        const cell = jQuery('<td class="text-break"/>').appendTo(tr);

        if (group) {
            if (Array.isArray(value)) {
                cell.append(jQuery('<span class="text-body-secondary small"/>').text((this._options.texts?.items ?? Lang.t('%d items')).replace('%d', `${value.length}`)));
            }

            return;
        }

        cell.append(this._format(value));
    }

    /**
     * Value by type
     * @param {unknown} value
     * @returns {JQuery}
     * @protected
     */
    protected _format(value: unknown): JQuery {
        if (value === null || value === undefined || value === '') {
            return jQuery('<span class="text-body-secondary"/>').text('–');
        }

        if (typeof value === 'boolean') {
            return jQuery('<span class="badge"/>')
            .addClass(value ? 'text-bg-success' : 'text-bg-secondary')
            .text(value ? this._options.texts?.yes ?? Lang.t('yes') : this._options.texts?.no ?? Lang.t('no'));
        }

        if (typeof value === 'number') {
            return jQuery('<span class="font-monospace"/>').text(value.toLocaleString());
        }

        if (Array.isArray(value)) {
            if (value.length === 0) {
                return jQuery('<span class="text-body-secondary"/>').text('[]');
            }

            const box = jQuery('<span/>');

            for (const item of value) {
                box.append(jQuery('<span class="badge text-bg-light border me-1"/>').text(typeof item === 'string' ? item : JSON.stringify(item)));
            }

            return box;
        }

        if (typeof value === 'object') {
            const text = JSON.stringify(value);

            return jQuery('<code class="small"/>').text(text === '{}' ? '{}' : text);
        }

        const text = String(value);

        return jQuery('<span style="white-space:pre-wrap"/>').text(text.length > 2000 ? `${text.slice(0, 2000)}…` : text);
    }

}
