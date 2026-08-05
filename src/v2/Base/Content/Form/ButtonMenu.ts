import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';
import {ButtonClass} from '../Button/ButtonClass';
import {Icon, IconFa} from '../Icon/Icon';
import {ButtonClickFn, ButtonShape} from './Button';

/**
 * ButtonMenuPosition
 */
export enum ButtonMenuPosition {
    none = 'unset',
    relative = 'relative'
}

/**
 * ButtonMenu options
 */
export type ButtonMenuOptions = WidgetOptions & {
    icon?: IconFa|string;
    positionRight?: boolean;
    btnClass?: ButtonClass;
    shape?: ButtonShape|string;
    position?: ButtonMenuPosition;
    title?: ComponentContent;

    /**
     * menu items added to the dropdown (a divider item adds a divider)
     * @member {{title?: ComponentContent; click?: ButtonClickFn; icon?: IconFa|string; divider?: boolean}[]}
     */
    items?: {title?: ComponentContent; click?: ButtonClickFn; icon?: IconFa|string; divider?: boolean}[];
};

/**
 * ButtonMenu object (a button that opens a Bootstrap 5 dropdown menu)
 */
export class ButtonMenu extends Widget {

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
    public constructor(opt?: ButtonMenuOptions) {
        let options: ButtonMenuOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="btn-group"/>');

        super(options);

        const position = options.position ?? ButtonMenuPosition.relative;
        this._element.css('position', `${position}`);

        const btnClass = options.btnClass ?? ButtonClass.default;
        const shape = options.shape ?? '';

        // Bootstrap 5 dropdown toggle
        this._button = jQuery<HTMLButtonElement>(
            `<button type="button" class="btn ${btnClass} ${shape} dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"></button>`
        ).appendTo(this._element);

        if (options.icon !== undefined) {
            new Icon({symbol: options.icon}).appendTo(this._button);
        }

        if (options.title !== undefined) {
            Component.appendContentTo(this._button, options.title);
        }

        this._dropDownMenu = jQuery<HTMLDivElement>('<div class="dropdown-menu"/>').appendTo(this._element);

        if (options.positionRight) {
            // Bootstrap 5: dropdown-menu-end (was dropdown-menu-right)
            this._dropDownMenu.addClass('dropdown-menu-end');
        }

        if (options.items !== undefined) {
            for (const item of options.items) {
                if (item.divider) {
                    this.addDivider();
                } else if (item.title !== undefined && item.click !== undefined) {
                    this.addMenuItem(item.title, item.click, item.icon);
                }
            }
        }
    }

    /**
     * addMenuItem
     * @param {ComponentContent} title
     * @param {ButtonClickFn} clickFn
     * @param {IconFa|string} icon
     */
    public addMenuItem(title: ComponentContent, clickFn: ButtonClickFn, icon?: IconFa|string): void {
        const item = jQuery<HTMLAnchorElement>('<a class="dropdown-item" href="#"/>').appendTo(this._dropDownMenu);

        if (icon !== undefined) {
            new Icon({symbol: icon}).appendTo(item);
            item.append('&nbsp;&nbsp;');
        }

        const textSpan = jQuery('<span></span>').appendTo(item);
        Component.appendContentTo(textSpan, title);

        item.on('click', (event: JQuery.ClickEvent): void => {
            clickFn();
            event.preventDefault();
        });
    }

    /**
     * addDivider
     */
    public addDivider(): void {
        jQuery('<div class="dropdown-divider"/>').appendTo(this._dropDownMenu);
    }

    /**
     * getButtonElement
     * @returns {JQuery<HTMLButtonElement>}
     */
    public getButtonElement(): JQuery<HTMLButtonElement> {
        return this._button;
    }

}
