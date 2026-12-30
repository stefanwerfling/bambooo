/**
 * One field of a form generated from a schema description
 */
export interface SchemaField {

    /**
     * Element of the field (the control)
     * @returns {JQuery}
     */
    getElement(): JQuery;

    /**
     * Value of the field; undefined = key not set. Throws an Error with the field path on invalid input
     * @returns {unknown}
     */
    getValue(): unknown;

}
