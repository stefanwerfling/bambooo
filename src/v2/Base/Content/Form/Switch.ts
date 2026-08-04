import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * SwitchChangeFn
 */
export type SwitchChangeFn = (value: boolean) => void;

/**
 * Switch options
 */
export type SwitchOptions = WidgetOptions & {
    label?: string|JQuery;
    change?: SwitchChangeFn;
};

/**
 * Switch object
 */
export class Switch extends Widget implements IReadOnly {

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
     * @param {SwitchOptions} opt
     */
    public constructor(opt?: SwitchOptions) {
        let options: SwitchOptions = {};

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

        options.class = ['form-group'].concat(options.class);

        super(options);

        const id = this._uniqId();
        const control = jQuery('<div class="custom-control custom-switch" />').appendTo(this._element);

        this._input = jQuery<HTMLInputElement>(`<input type="checkbox" class="custom-control-input" id="${id}" />`).appendTo(control);
        this._label = jQuery<HTMLLabelElement>(`<label class="custom-control-label" for="${id}" />`).appendTo(control);

        this.setLabel(options.label ?? '');

        if (options.change !== undefined) {
            this.setChangeFn(options.change);
        }
    }

    /**
     * setLabel
     * @param {string|JQuery} label
     */
    public setLabel(label: string|JQuery): void {
        this._label.empty().append(label);
    }

    /**
     * setEnable
     * @param {boolean} enable
     */
    public setEnable(enable: boolean): void {
        this._input.prop('checked', enable);
        this._input.trigger('change');
    }

    /**
     * isEnable
     * @returns {boolean}
     */
    public isEnable(): boolean {
        return this._input.is(':checked');
    }

    /**
     * setChangeFn
     * @param {SwitchChangeFn} onChangeFn
     */
    public setChangeFn(onChangeFn: SwitchChangeFn): void {
        this._input.off('change').on('change', (): void => {
            onChangeFn(this.isEnable());
        });
    }

    /**
     * setInativ
     * @param {boolean} inactiv
     */
    public setInativ(inactiv: boolean): void {
        if (inactiv) {
            this._input.attr('disabled', 'disabled');
        } else {
            this._input.removeAttr('disabled');
        }
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        this.setInativ(readonly);
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._input.is('[disabled=disabled]');
    }

}
