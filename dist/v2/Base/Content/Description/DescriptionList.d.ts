import { Widget, WidgetOptions } from '../../Widget';
import { DescriptionListEntry, DescriptionListEntryType } from './DescriptionListEntry';
/**
 * DescriptionListType
 */
export declare enum DescriptionListType {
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
export declare class DescriptionList extends Widget {
    /**
     * Type
     * @protected
     * @member {DescriptionListType}
     */
    protected _type: DescriptionListType;
    /**
     * Constructor
     * @param {DescriptionListOptions} opt
     */
    constructor(opt?: DescriptionListOptions);
    /**
     * Create an entry
     * @param {DescriptionListEntryType} type
     * @returns {DescriptionListEntry}
     */
    createEntry(type?: DescriptionListEntryType): DescriptionListEntry;
}
