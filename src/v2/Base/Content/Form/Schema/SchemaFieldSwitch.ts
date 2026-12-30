import {Switch} from '../Switch';
import {SchemaField} from './SchemaField';

/**
 * Required boolean field
 */
export class SchemaFieldSwitch implements SchemaField {

    /**
     * switch
     * @protected
     * @member {Switch}
     */
    protected _switch: Switch;

    /**
     * Constructor
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    public constructor(value: unknown, readOnly: boolean) {
        this._switch = new Switch({enable: value === true, readOnly: readOnly});
    }

    /**
     * Element
     * @returns {JQuery}
     */
    public getElement(): JQuery {
        return this._switch.getElement();
    }

    /**
     * Value
     * @returns {unknown}
     */
    public getValue(): unknown {
        return this._switch.isEnable();
    }

}
