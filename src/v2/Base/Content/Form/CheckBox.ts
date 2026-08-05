import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * CheckBoxClickFn
 */
export type CheckBoxClickFn = () => void;

/**
 * CheckBox options
 */
export type CheckBoxOptions = WidgetOptions & {
    label?: ComponentContent;
    checked?: boolean;
    click?: CheckBoxClickFn;
    readOnly?: boolean;
};

/**
 * CheckBox object
 */
export class CheckBox extends Widget implements IReadOnly {

    /**
     * input
     * @protected
     * @member {JQuery<HTMLInputElement>}
     */
    protected _input: JQuery<HTMLInputElement>;

    /**
     * label
     * @protected
     * @member {JQuery<HTMLLabelElement>}
     */
    protected _label: JQuery<HTMLLabelElement>;

    /**
     * Constructor
     * @param {CheckBoxOptions} opt
     */
    public constructor(opt?: CheckBoxOptions) {
        let options: CheckBoxOptions = {};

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

        options.class = ['form-check'].concat(options.class);

        super(options);

        this._input = jQuery<HTMLInputElement>('<input type="checkbox" class="form-check-input">').appendTo(this._element);
        this._label = jQuery<HTMLLabelElement>('<label class="form-check-label">').appendTo(this._element);

        this.setLabel(options.label ?? '');

        if (options.checked !== undefined) {
            this.setChecked(options.checked);
        }

        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * setLabel
     * @param {string|JQuery} label
     */
    public setLabel(label: ComponentContent): void {
        Component.appendContentTo(this._label.empty(), label);
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._input.attr('disabled', 'disabled');
        } else {
            this._input.removeAttr('disabled');
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._input.is('[disabled=disabled]');
    }

    /**
     * is box checked
     * @returns {boolean}
     */
    public isChecked(): boolean {
        return this._input.is(':checked');
    }

    /**
     * Set the box checked or remove checked
     * @param {boolean} checked
     */
    public setChecked(checked: boolean): void {
        this._input.prop('checked', checked);
    }

    /**
     * Set the onclick function for checkbox
     * @param {CheckBoxClickFn} fn
     */
    public setOnClickFn(fn: CheckBoxClickFn): void {
        this._input.off('click').on('click', (): void => {
            fn();
        });
    }

}
