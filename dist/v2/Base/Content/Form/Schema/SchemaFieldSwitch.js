"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemaFieldSwitch = void 0;
const Switch_1 = require("../Switch");
/**
 * Required boolean field
 */
class SchemaFieldSwitch {
    /**
     * switch
     * @protected
     * @member {Switch}
     */
    _switch;
    /**
     * Constructor
     * @param {unknown} value
     * @param {boolean} readOnly
     */
    constructor(value, readOnly) {
        this._switch = new Switch_1.Switch({ enable: value === true, readOnly: readOnly });
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._switch.getElement();
    }
    /**
     * Value
     * @returns {unknown}
     */
    getValue() {
        return this._switch.isEnable();
    }
}
exports.SchemaFieldSwitch = SchemaFieldSwitch;
