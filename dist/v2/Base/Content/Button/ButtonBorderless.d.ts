import { ButtonDefaultClickFn } from './ButtonDefault';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * ButtonBorderless options
 */
export type ButtonBorderlessOptions = WidgetOptions & {
    title?: string;
    icon?: string;
    click?: ButtonDefaultClickFn;
    clickEnable?: boolean;
};
/**
 * ButtonBorderless object
 */
export declare class ButtonBorderless extends Widget {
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
     * click enable
     * @protected
     * @member {boolean}
     */
    protected _clickEnable: boolean;
    /**
     * Constructor
     * @param {ButtonBorderlessOptions} opt
     */
    constructor(opt?: ButtonBorderlessOptions);
    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    setValue(title?: string, icon?: string): void;
    /**
     * setOnClickFn
     * @param {ButtonDefaultClickFn} onClick
     */
    setOnClickFn(onClick: ButtonDefaultClickFn): void;
    /**
     * setClickEnable
     * @param {boolean} enable
     */
    setClickEnable(enable: boolean): void;
}
