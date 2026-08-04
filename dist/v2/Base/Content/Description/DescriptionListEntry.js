"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescriptionListEntry = exports.DescriptionListEntryType = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Description list entry type
 */
var DescriptionListEntryType;
(function (DescriptionListEntryType) {
    DescriptionListEntryType[DescriptionListEntryType["none"] = 0] = "none";
    DescriptionListEntryType[DescriptionListEntryType["col_4_8"] = 1] = "col_4_8";
    DescriptionListEntryType[DescriptionListEntryType["col_3_9"] = 2] = "col_3_9";
})(DescriptionListEntryType || (exports.DescriptionListEntryType = DescriptionListEntryType = {}));
/**
 * DescriptionListEntry object
 */
class DescriptionListEntry extends Widget_1.Widget {
    /**
     * Label element
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    _label;
    /**
     * Constructor
     * @param {DescriptionListEntryOptions} opt
     */
    constructor(opt) {
        const options = opt;
        const label = jQuery('<dt />').appendTo(options.list);
        options.element = jQuery('<dd />').appendTo(options.list);
        super(options);
        this._label = label;
        switch (options.type ?? DescriptionListEntryType.none) {
            case DescriptionListEntryType.col_4_8:
                this._label.addClass('col-sm-4');
                this._element.addClass('col-sm-8');
                break;
            case DescriptionListEntryType.col_3_9:
                this._label.addClass('col-sm-3');
                this._element.addClass('col-sm-9');
                break;
        }
        if (options.label !== undefined) {
            this.setLabel(options.label);
        }
    }
    /**
     * Return the label element
     * @returns {JQuery<HTMLElement>}
     */
    getLabelElement() {
        return this._label;
    }
    /**
     * Set the label
     * @param {string|JQuery} str
     */
    setLabel(str) {
        Component_1.Component.appendContentTo(this._label.empty(), str);
    }
}
exports.DescriptionListEntry = DescriptionListEntry;
