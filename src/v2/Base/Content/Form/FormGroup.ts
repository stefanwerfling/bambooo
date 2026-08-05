import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * FormGroup options
 */
export type FormGroupOptions = WidgetOptions & {
    label?: ComponentContent;
};

/**
 * FormGroup object
 */
export class FormGroup extends Widget {

    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>|null}
     */
    protected _label: JQuery<HTMLLabelElement>|null = null;

    /**
     * Constructor
     * @param {FormGroupOptions} opt
     */
    public constructor(opt?: FormGroupOptions) {
        let options: FormGroupOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        // Bootstrap 5 removed the `.form-group` bottom margin, so add `mb-3`
        // to keep vertical breathing room between form rows.
        options.class = ['form-group', 'mb-3'].concat(options.class);

        super(options);

        if (options.label !== undefined) {
            this.setLabel(options.label);
        }
    }

    /**
     * Create the label object element
     * @protected
     * @returns {JQuery<HTMLLabelElement>}
     */
    protected _getLabel(): JQuery<HTMLLabelElement> {
        if (this._label === null) {
            this._label = jQuery<HTMLLabelElement>('<label class="form-label"/>').prependTo(this._element);
        }

        return this._label;
    }

    /**
     * setLabel
     * @param {string|JQuery} label
     */
    public setLabel(label: ComponentContent): void {
        Component.appendContentTo(this._getLabel().empty(), label);
    }

    /**
     * getLabelElement
     * @returns {JQuery<HTMLLabelElement>}
     */
    public getLabelElement(): JQuery<HTMLLabelElement> {
        return this._getLabel();
    }

    /**
     * Clear the elements from the group
     */
    public clear(): void {
        if (this._label !== null) {
            this._label.detach();
        }

        this._element.empty();

        if (this._label !== null) {
            this._label.prependTo(this._element);
        }
    }

}
