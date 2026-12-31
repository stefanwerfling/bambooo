"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiteralInput = exports.LiteralType = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Widget_1 = require("../../Widget");
/**
 * Type of a literal value
 */
var LiteralType;
(function (LiteralType) {
    LiteralType["text"] = "text";
    LiteralType["number"] = "number";
    LiteralType["boolean"] = "boolean";
    LiteralType["json"] = "json";
})(LiteralType || (exports.LiteralType = LiteralType = {}));
/**
 * LiteralInput - a fixed value with its type: text, number, yes / no or JSON (lists, objects, null); the type starts
 * from the value, so `5` stays a number and `"5"` a text.
 */
class LiteralInput extends Widget_1.Widget {
    /**
     * type select
     * @protected
     * @member {JQuery}
     */
    _type;
    /**
     * value control
     * @protected
     * @member {JQuery}
     */
    _control;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    _readOnly;
    /**
     * Constructor
     * @param {LiteralInputOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div class="input-group"/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-literal-input'].concat(options.class);
        super(options);
        this._readOnly = options.readOnly === true;
        this._type = jQuery('<select class="form-select" style="max-width:8rem"/>').prop('disabled', this._readOnly).appendTo(this._element);
        for (const type of Object.values(LiteralType)) {
            jQuery('<option/>').val(type).text(LiteralInput.typeLabel(type)).appendTo(this._type);
        }
        this._control = jQuery('<input class="form-control"/>');
        const type = LiteralInput.typeOf(options.value);
        this._type.val(type);
        this._render(type, options.value);
        this._type.on('change', () => {
            let current = '';
            try {
                current = this.getValue();
            }
            catch {
                // keep the text
            }
            this._render(`${this._type.val()}`, current);
        });
    }
    /**
     * Name of a type for people
     * @param {string} type
     * @returns {string}
     */
    static typeLabel(type) {
        switch (type) {
            case LiteralType.number:
                return Lang_1.Lang.t('Number');
            case LiteralType.boolean:
                return Lang_1.Lang.t('Yes/no');
            case LiteralType.json:
                return Lang_1.Lang.t('JSON');
            default:
                return Lang_1.Lang.t('Text');
        }
    }
    /**
     * Type of a value
     * @param {unknown} value
     * @returns {LiteralType}
     */
    static typeOf(value) {
        switch (typeof value) {
            case 'number':
                return LiteralType.number;
            case 'boolean':
                return LiteralType.boolean;
            case 'string':
            case 'undefined':
                return LiteralType.text;
            default:
                return LiteralType.json;
        }
    }
    /**
     * Value (throws on an invalid number or JSON)
     * @returns {unknown}
     */
    getValue() {
        const text = `${this._control.val() ?? ''}`;
        switch (`${this._type.val()}`) {
            case LiteralType.number: {
                const n = Number(text.trim());
                if (text.trim() === '' || !Number.isFinite(n)) {
                    throw new Error(Lang_1.Lang.t('a number is expected'));
                }
                return n;
            }
            case LiteralType.boolean:
                return text === 'true';
            case LiteralType.json:
                try {
                    return JSON.parse(text);
                }
                catch {
                    throw new Error(Lang_1.Lang.t('valid JSON is expected'));
                }
            default:
                return text;
        }
    }
    /**
     * Control for a type
     * @param {LiteralType} type
     * @param {unknown} value
     * @protected
     */
    _render(type, value) {
        this._control.remove();
        switch (type) {
            case LiteralType.boolean:
                this._control = jQuery('<select class="form-select"/>')
                    .append(jQuery('<option value="true"/>').text(Lang_1.Lang.t('yes')), jQuery('<option value="false"/>').text(Lang_1.Lang.t('no')))
                    .val(value === true || value === 'true' ? 'true' : 'false');
                break;
            case LiteralType.number:
                this._control = jQuery('<input type="number" class="form-control" step="any"/>').val(typeof value === 'number' ? value : Number(value) || '');
                break;
            case LiteralType.json:
                this._control = jQuery('<input type="text" class="form-control font-monospace" spellcheck="false"/>').val(value === undefined ? '' : JSON.stringify(value));
                break;
            default:
                this._control = jQuery('<input type="text" class="form-control"/>').val(typeof value === 'string' ? value : value === undefined || value === null ? '' : String(value));
        }
        this._control.prop('disabled', this._readOnly).appendTo(this._element);
    }
}
exports.LiteralInput = LiteralInput;
