"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileUpload = void 0;
const Card_1 = require("../Card/Card");
const FormRow_1 = require("./FormRow");
/**
 * FileUpload (a Card with an action row for upload controls)
 */
class FileUpload extends Card_1.Card {
    /**
     * Constructor
     * @param {FileUploadOptions} opt
     */
    constructor(opt) {
        super(opt);
        const rowAction = new FormRow_1.FormRow();
        rowAction.appendTo(this.getBodyElement());
        rowAction.createCol(6, FormRow_1.FormRowColType.lg);
    }
}
exports.FileUpload = FileUpload;
