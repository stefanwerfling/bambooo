import {Lang} from '../../../../Lang/Lang';
import {Select, SelectOption} from '../Select';
import {SchemaField} from './SchemaField';

/**
 * Choice field (enum, boolean with "not set", equal constants); option keys map to the values
 */
export class SchemaFieldSelect implements SchemaField {

    /**
     * Option key of "not set"
     */
    public static readonly UNSET = '\u0000unset';

    /**
     * select
     * @protected
     * @member {Select}
     */
    protected _select: Select;

    /**
     * values by option key
     * @protected
     * @member {Map<string, unknown>}
     */
    protected _values: Map<string, unknown> = new Map<string, unknown>();

    /**
     * Constructor
     * @param {[string, unknown][]} choices label + value
     * @param {boolean} unset offer "not set" (undefined)
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    public constructor(choices: [string, unknown][], unset: boolean, value: unknown, readOnly: boolean) {
        const options: SelectOption[] = [];

        if (unset) {
            options.push({key: SchemaFieldSelect.UNSET, value: Lang.t('- not set -')});
            this._values.set(SchemaFieldSelect.UNSET, undefined);
        }

        let selected = unset ? SchemaFieldSelect.UNSET : '';

        choices.forEach(([label, choice]: [string, unknown], index: number): void => {
            const key = `v${index}`;

            options.push({key: key, value: label});
            this._values.set(key, choice);

            if (choice === value || (selected === '' && index === 0)) {
                selected = key;
            }
        });

        this._select = new Select({values: options, readOnly: readOnly});
        this._select.setSelectedValue(selected);
    }

    /**
     * Element
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._select.getElement();
    }

    /**
     * Value
     * @returns {unknown}
     */
    public getValue(): unknown {
        return this._values.get(this._select.getSelectedValue());
    }

}
