import { Button, ButtonOptions } from '../Form/Button';
import { ButtonClass } from './ButtonClass';
/**
 * ButtonDefaultType
 */
export declare enum ButtonDefaultType {
    none = "",
    small = "btn-sm"
}
/**
 * Button default Position
 */
export declare enum ButtonDefaultPosition {
    left = "",
    right = "float-right"
}
/**
 * ButtonDefaultClickFn
 */
export type ButtonDefaultClickFn = () => void;
/**
 * ButtonDefault options
 */
export type ButtonDefaultOptions = ButtonOptions & {
    title?: string;
    icon?: string;
    position?: ButtonDefaultPosition;
};
/**
 * ButtonDefault object
 */
export declare class ButtonDefault extends Button {
    /**
     * class
     * @protected
     * @member {ButtonClass}
     */
    protected _class: ButtonClass;
    /**
     * title
     * @protected
     * @member {string}
     */
    protected _title: string;
    /**
     * icon
     * @protected
     * @member {string}
     */
    protected _icon: string;
    /**
     * Constructor
     * @param {ButtonDefaultOptions} opt
     */
    constructor(opt?: ButtonDefaultOptions);
    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    setValue(title?: string, icon?: string): void;
    /**
     * Set button class
     * @param {ButtonClass} btnClass
     */
    setBtnClass(btnClass?: ButtonClass): void;
}
