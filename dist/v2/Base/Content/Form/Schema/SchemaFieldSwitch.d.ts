import { Switch } from '../Switch';
import { SchemaField } from './SchemaField';
/**
 * Required boolean field
 */
export declare class SchemaFieldSwitch implements SchemaField {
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
    constructor(value: unknown, readOnly: boolean);
    /**
     * Element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * Value
     * @returns {unknown}
     */
    getValue(): unknown;
}
