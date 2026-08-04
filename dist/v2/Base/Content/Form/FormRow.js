"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormRow = exports.FormRowColType = void 0;
const Widget_1 = require("../../Widget");
/**
 * FormRowColType
 */
var FormRowColType;
(function (FormRowColType) {
    FormRowColType[FormRowColType["none"] = 0] = "none";
    FormRowColType[FormRowColType["sm"] = 1] = "sm";
    FormRowColType[FormRowColType["lg"] = 2] = "lg";
    FormRowColType[FormRowColType["auto"] = 3] = "auto";
})(FormRowColType || (exports.FormRowColType = FormRowColType = {}));
/**
 * FormRow object
 */
class FormRow extends Widget_1.Widget {
    /**
     * Constructor
     * @param {FormRowOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const classes = ['row'];
        if (options.style) {
            classes.push(options.style);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
    /**
     * Create a col element
     * @param {number} size
     * @param {FormRowColType} colType
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    createCol(size, colType = FormRowColType.sm, addClass) {
        let tclass = 'col';
        let tsize = size;
        switch (colType) {
            case FormRowColType.none:
                break;
            case FormRowColType.sm:
                tclass = `${tclass}-sm`;
                break;
            case FormRowColType.lg:
                tclass = `${tclass}-lg`;
                break;
            case FormRowColType.auto:
                tclass = `${tclass}-auto`;
                tsize = 0;
                break;
        }
        if (tsize > 0) {
            tclass = `${tclass}-${size}`;
        }
        if (addClass) {
            tclass = `${tclass} ${addClass}`;
        }
        return jQuery(`<div class="${tclass}">`).appendTo(this._element);
    }
    /**
     * Create auto col element
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    createAutoCol(addClass) {
        return this.createCol(0, FormRowColType.auto, addClass);
    }
}
exports.FormRow = FormRow;
