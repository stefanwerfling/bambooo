import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * SwitchChangeFn
 */
export type SwitchChangeFn = (value: boolean) => void;
/**
 * Switch options
 */
export type SwitchOptions = WidgetOptions & {
    label?: ComponentContent;
    change?: SwitchChangeFn;
    enable?: boolean;
    readOnly?: boolean;
};
/**
 * Switch object
 */
export declare class Switch extends Widget implements IReadOnly {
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
    constructor(opt?: SwitchOptions);
    /**
     * setLabel
     * @param {string|JQuery} label
     */
    setLabel(label: ComponentContent): void;
    /**
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable: boolean): void;
    /**
     * isEnable
     * @returns {boolean}
     */
    isEnable(): boolean;
    /**
     * setChangeFn
     * @param {SwitchChangeFn} onChangeFn
     */
    setChangeFn(onChangeFn: SwitchChangeFn): void;
    /**
     * setInativ
     * @param {boolean} inactiv
     */
    setInativ(inactiv: boolean): void;
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
