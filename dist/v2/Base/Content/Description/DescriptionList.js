"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescriptionList = exports.DescriptionListType = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
const DescriptionListEntry_1 = require("./DescriptionListEntry");
/**
 * DescriptionListType
 */
var DescriptionListType;
(function (DescriptionListType) {
    DescriptionListType[DescriptionListType["none"] = 0] = "none";
    DescriptionListType[DescriptionListType["horizontal"] = 1] = "horizontal";
})(DescriptionListType || (exports.DescriptionListType = DescriptionListType = {}));
/**
 * DescriptionList object
 */
class DescriptionList extends Widget_1.Widget {
    /**
     * Type
     * @protected
     * @member {DescriptionListType}
     */
    _type = DescriptionListType.none;
    /**
     * Constructor
     * @param {DescriptionListOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<dl />');
        super(options);
        this._type = options.type ?? DescriptionListType.none;
        if (this._type === DescriptionListType.horizontal) {
            this._element.addClass('row');
        }
        if (options.entries) {
            for (const def of options.entries) {
                const entry = this.createEntry(def.type ?? DescriptionListEntry_1.DescriptionListEntryType.none);
                if (def.label !== undefined) {
                    entry.setLabel(def.label);
                }
                if (def.content !== undefined) {
                    Component_1.Component.appendContentTo(entry.getElement(), def.content);
                }
            }
        }
    }
    /**
     * Create an entry
     * @param {DescriptionListEntryType} type
     * @returns {DescriptionListEntry}
     */
    createEntry(type = DescriptionListEntry_1.DescriptionListEntryType.none) {
        let aType = DescriptionListEntry_1.DescriptionListEntryType.none;
        if (this._type === DescriptionListType.horizontal) {
            aType = type;
        }
        const entry = new DescriptionListEntry_1.DescriptionListEntry({
            list: this._element,
            type: aType
        });
        this._children.push(entry);
        return entry;
    }
}
exports.DescriptionList = DescriptionList;
