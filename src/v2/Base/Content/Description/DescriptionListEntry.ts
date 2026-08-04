import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Description list entry type
 */
export enum DescriptionListEntryType {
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
export class DescriptionListEntry extends Widget {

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
    public constructor(opt: DescriptionListEntryOptions) {
        const options: DescriptionListEntryOptions = opt;

        const label = jQuery<HTMLElement>('<dt />').appendTo(options.list);

        options.element = jQuery<HTMLElement>('<dd />').appendTo(options.list);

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
    public getLabelElement(): JQuery<HTMLElement> {
        return this._label;
    }

    /**
     * Set the label
     * @param {string|JQuery} str
     */
    public setLabel(str: ComponentContent): void {
        Component.appendContentTo(this._label.empty(), str);
    }

}
