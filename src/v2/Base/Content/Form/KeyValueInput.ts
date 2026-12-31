import {Lang} from '../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Control of a KeyValueInput cell
 */
export type KeyValueControl = {
    getElement(): JQuery;
    getValue(): unknown;
};

/**
 * Creates the control of a key (string) or a value
 */
export type KeyValueControlFn = (value: unknown) => KeyValueControl;

/**
 * KeyValueInput options
 */
export type KeyValueInputOptions = WidgetOptions & {
    value?: Record<string, unknown>;

    /**
     * control of a key, default a text input
     */
    keyControl?: KeyValueControlFn;

    /**
     * control of a value, default a text input
     */
    valueControl?: KeyValueControlFn;

    /**
     * column titles
     */
    keyTitle?: string;
    valueTitle?: string;

    /**
     * icon between key and value (Font Awesome), default an arrow
     */
    separator?: string;

    /**
     * text of the add button, default 'Add'
     */
    addText?: string;
    readOnly?: boolean;
};

/**
 * KeyValueInput - a record as rows key → value with add / remove instead of JSON; the app supplies the controls
 * (e.g. a path picker as key, a typed value or another picker as value). Rows with an empty key are left out.
 */
export class KeyValueInput extends Widget {

    /**
     * rows
     * @protected
     * @member {{row: JQuery, key: KeyValueControl, value: KeyValueControl}[]}
     */
    protected _rows: {row: JQuery; key: KeyValueControl; value: KeyValueControl;}[] = [];

    /**
     * row container
     * @protected
     * @member {JQuery}
     */
    protected _list: JQuery;

    /**
     * options
     * @protected
     * @member {KeyValueInputOptions}
     */
    protected _options: KeyValueInputOptions;

    /**
     * Constructor
     * @param {KeyValueInputOptions} opt
     */
    public constructor(opt?: KeyValueInputOptions) {
        const options: KeyValueInputOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-key-value-input'].concat(options.class);

        super(options);

        this._options = options;

        if (options.keyTitle !== undefined || options.valueTitle !== undefined) {
            const head = jQuery('<div class="row g-2 small text-body-secondary mb-1"/>').appendTo(this._element);

            jQuery('<div class="col-5"/>').text(options.keyTitle ?? '').appendTo(head);
            jQuery('<div class="col"/>').text(options.valueTitle ?? '').appendTo(head);
        }

        this._list = jQuery('<div/>').appendTo(this._element);

        for (const [key, value] of Object.entries(options.value ?? {})) {
            this.addRow(key, value);
        }

        if (options.readOnly !== true) {
            jQuery('<button type="button" class="btn btn-sm btn-outline-primary"/>')
            .append(jQuery('<i class="fa-solid fa-plus me-1" aria-hidden="true"/>'), document.createTextNode(options.addText ?? Lang.t('Add')))
            .on('click', (): void => {
                this.addRow('', undefined);
            })
            .appendTo(this._element);
        }
    }

    /**
     * Add a row
     * @param {string} key
     * @param {unknown} value
     */
    public addRow(key: string, value: unknown): void {
        const text = (v: unknown): KeyValueControl => {
            const input = jQuery('<input type="text" class="form-control"/>').val(v === undefined ? '' : String(v)).prop('readonly', this._options.readOnly === true);

            return {getElement: (): JQuery => input, getValue: (): unknown => `${input.val() ?? ''}`};
        };
        const keyControl = (this._options.keyControl ?? text)(key);
        const valueControl = (this._options.valueControl ?? text)(value);
        const row = jQuery('<div class="row g-2 align-items-start mb-2"/>').appendTo(this._list);

        jQuery('<div class="col-5"/>').append(keyControl.getElement()).appendTo(row);
        jQuery('<div class="col-auto pt-2 text-body-secondary"/>')
        .append(jQuery('<i class="fa-solid" aria-hidden="true"/>').addClass(this._options.separator ?? 'fa-arrow-left'))
        .appendTo(row);
        jQuery('<div class="col"/>').append(valueControl.getElement()).appendTo(row);

        const entry = {row: row, key: keyControl, value: valueControl};

        if (this._options.readOnly !== true) {
            jQuery('<div class="col-auto"/>').append(
                jQuery('<button type="button" class="btn btn-link text-danger px-1"/>')
                .attr('title', Lang.t('Remove'))
                .append(jQuery('<i class="fa-solid fa-trash" aria-hidden="true"/>'))
                .on('click', (): void => {
                    row.remove();
                    this._rows = this._rows.filter((r): boolean => r !== entry);
                })
            ).appendTo(row);
        }

        this._rows.push(entry);
    }

    /**
     * Value (rows with an empty key are left out; throws on a duplicate key or an invalid value)
     * @returns {Record<string, unknown>}
     */
    public getValue(): Record<string, unknown> {
        const result: Record<string, unknown> = {};

        for (const r of this._rows) {
            const key = `${r.key.getValue() ?? ''}`.trim();

            if (key === '') {
                continue;
            }

            if (Object.hasOwn(result, key)) {
                throw new Error(Lang.t('"%s" is used twice', key));
            }

            result[key] = r.value.getValue();
        }

        return result;
    }

    /**
     * Number of rows
     * @returns {number}
     */
    public count(): number {
        return this._rows.length;
    }

}
