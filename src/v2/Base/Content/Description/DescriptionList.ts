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
 * DescriptionList options
 */
export type DescriptionListOptions = WidgetOptions & {
    type?: DescriptionListType;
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
