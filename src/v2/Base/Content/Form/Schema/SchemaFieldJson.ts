import {Textarea} from '../Textarea';
import {SchemaField} from './SchemaField';
import {SchemaJson} from './SchemaJson';

/**
 * JSON fallback field (arrays, maps, unions, unknown). Empty: undefined when optional, else null
 */
export class SchemaFieldJson implements SchemaField {

    /**
     * textarea
     * @protected
     * @member {Textarea}
     */
    protected _textarea: Textarea;

    /**
     * Constructor
     * @param {string} _path
     * @param {boolean} _optional
     * @param {unknown} value
     * @param {boolean} readOnly
     * @param {number} rows
     */
    public constructor(protected readonly _path: string, protected readonly _optional: boolean, value: unknown, readOnly: boolean, rows: number = 4) {
        this._textarea = new Textarea({
            rows: rows,
            value: SchemaJson.format(value),
            readOnly: readOnly,
            class: 'font-monospace small'
        });
    }

    /**
     * Element
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._textarea.getElement();
    }

    /**
     * Value
     * @returns {unknown}
     */
    public getValue(): unknown {
        const text = this._textarea.getValue();

        if (text.trim() === '') {
            return this._optional ? undefined : null;
        }

        return SchemaJson.parse(text, this._path);
    }

}
