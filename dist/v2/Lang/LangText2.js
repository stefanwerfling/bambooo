"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LangText2 = void 0;
const LangText_1 = require("./LangText");
/**
 * LangText2 with params
 */
class LangText2 extends LangText_1.LangText {
    /**
     * Constructor
     * @param {LangText2Options} opt
     */
    constructor(opt) {
        super(opt);
        this._element.data('lang_params', opt.params ?? []);
    }
}
exports.LangText2 = LangText2;
