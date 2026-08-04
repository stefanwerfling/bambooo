import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';
import {DescriptionListEntry, DescriptionListEntryType} from './DescriptionListEntry';

/**
 * DescriptionListType
 */
export enum DescriptionListType {
    none = 0,
    horizontal = 1
}

/**
 * An entry definition for the DescriptionList constructor
 */
export type DescriptionListEntryDefinition = {
    label?: string|JQuery;
    type?: DescriptionListEntryType;
    content?: ComponentContent|ComponentContent[];
};

/**
 * DescriptionList options
 */
export type DescriptionListOptions = WidgetOptions & {
    type?: DescriptionListType;
    entries?: DescriptionListEntryDefinition[];
};

/**
 * DescriptionList object
 */
export class DescriptionList extends Widget {

    /**
     * Type
     * @protected
     * @member {DescriptionListType}
     */
    protected _type: DescriptionListType = DescriptionListType.none;

    /**
     * Constructor
     * @param {DescriptionListOptions} opt
     */
    public constructor(opt?: DescriptionListOptions) {
        let options: DescriptionListOptions = {};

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
                const entry = this.createEntry(def.type ?? DescriptionListEntryType.none);

                if (def.label !== undefined) {
                    entry.setLabel(def.label);
                }

                if (def.content !== undefined) {
                    Component.appendContentTo(entry.getElement(), def.content);
                }
            }
        }
    }

    /**
     * Create an entry
     * @param {DescriptionListEntryType} type
     * @returns {DescriptionListEntry}
     */
    public createEntry(type: DescriptionListEntryType = DescriptionListEntryType.none): DescriptionListEntry {
        let aType = DescriptionListEntryType.none;

        if (this._type === DescriptionListType.horizontal) {
            aType = type;
        }

        const entry = new DescriptionListEntry({
            list: this._element,
            type: aType
        });

        this._children.push(entry);

        return entry;
    }

}
