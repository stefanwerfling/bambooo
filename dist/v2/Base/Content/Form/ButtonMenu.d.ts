import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
import { ButtonClass } from '../Button/ButtonClass';
import { IconFa } from '../Icon/Icon';
import { ButtonClickFn, ButtonShape } from './Button';
/**
 * ButtonMenuPosition
 */
export declare enum ButtonMenuPosition {
    none = "unset",
    relative = "relative"
}
/**
 * ButtonMenu options
 */
export type ButtonMenuOptions = WidgetOptions & {
    icon?: IconFa | string;
    positionRight?: boolean;
    btnClass?: ButtonClass;
    shape?: ButtonShape | string;
    position?: ButtonMenuPosition;
    title?: ComponentContent;
    /**
     * menu items added to the dropdown (a divider item adds a divider)
     * @member {{title?: ComponentContent; click?: ButtonClickFn; icon?: IconFa|string; divider?: boolean}[]}
     */
    items?: {
        title?: ComponentContent;
        click?: ButtonClickFn;
        icon?: IconFa | string;
        divider?: boolean;
    }[];
};
/**
 * ButtonMenu object (a button that opens a Bootstrap 5 dropdown menu)
 */
export declare class ButtonMenu extends Widget {
    /**
     * toggle button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    protected _button: JQuery<HTMLButtonElement>;
    /**
     * drop down menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _dropDownMenu: JQuery<HTMLDivElement>;
    /**
     * Constructor
     * @param {ButtonMenuOptions} opt
     */
    constructor(opt?: ButtonMenuOptions);
    /**
     * addMenuItem
     * @param {ComponentContent} title
     * @param {ButtonClickFn} clickFn
     * @param {IconFa|string} icon
     */
    addMenuItem(title: ComponentContent, clickFn: ButtonClickFn, icon?: IconFa | string): void;
    /**
     * addDivider
     */
    addDivider(): void;
    /**
     * getButtonElement
     * @returns {JQuery<HTMLButtonElement>}
     */
    getButtonElement(): JQuery<HTMLButtonElement>;
}
