import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * Description list entry type
 */
export declare enum DescriptionListEntryType {
    none = 0,
    col_4_8 = 1,
    col_3_9 = 2
}
/**
 * DescriptionListEntry options
 */
export type DescriptionListEntryOptions = WidgetOptions & {
    list: JQuery;
    type?: DescriptionListEntryType;
    label?: ComponentContent;
};
/**
 * DescriptionListEntry object
 */
export declare class DescriptionListEntry extends Widget {
    /**
     * Label element
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    protected _label: JQuery<HTMLElement>;
    /**
     * Constructor
     * @param {DescriptionListEntryOptions} opt
     */
    constructor(opt: DescriptionListEntryOptions);
    /**
     * Return the label element
     * @returns {JQuery<HTMLElement>}
     */
    getLabelElement(): JQuery<HTMLElement>;
    /**
     * Set the label
     * @param {string|JQuery} str
     */
    setLabel(str: ComponentContent): void;
}
