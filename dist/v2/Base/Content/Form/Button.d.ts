import { Widget, WidgetOptions } from '../../Widget';
import { ButtonClass } from '../Button/ButtonClass';
/**
 * ButtonType
 */
export declare enum ButtonType {
    default = "default",
    borderless = "borderless",
    cardCollapse = "cardCollapse"
}
/**
 * Button Shape
 */
export declare enum ButtonShape {
    none = "",
    lg = "btn-lg",
    sm = "btn-sm",
    xs = "btn-xs",
    flat = "btn-flat"
}
/**
 * ButtonClickFn
 */
export type ButtonClickFn = () => void;
/**
 * Button options
 */
export type ButtonOptions = WidgetOptions & {
    type?: ButtonType;
    btnClass?: ButtonClass;
    shape?: ButtonShape | string;
    click?: ButtonClickFn;
    clickEnable?: boolean;
    disabled?: boolean;
};
/**
 * Button object
 */
export declare class Button extends Widget {
    /**
     * click enable
     * @protected
     * @member {boolean}
     */
    protected _clickEnable: boolean;
    /**
     * Constructor
     * @param {ButtonOptions} opt
     */
    constructor(opt?: ButtonOptions);
    /**
     * setOnClickFn
     * @param {ButtonClickFn} onClick
     */
    setOnClickFn(onClick: ButtonClickFn): void;
    /**
     * setClickEnable
     * @param {boolean} enable
     */
    setClickEnable(enable: boolean): void;
    /**
     * setDisabled
     * @param {boolean} disable
     */
    setDisabled(disable: boolean): void;
}
