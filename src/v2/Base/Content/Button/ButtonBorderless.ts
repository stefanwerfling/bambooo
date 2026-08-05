import {ButtonDefaultClickFn} from './ButtonDefault';
import {Widget, WidgetOptions} from '../../Widget';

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
export class ButtonBorderless extends Widget {

    /**
     * title
     * @protected
     * @member {string}
     */
    protected _title: string = '';

    /**
     * icon
     * @protected
     * @member {string}
     */
    protected _icon: string = '';

    /**
     * click enable
     * @protected
     * @member {boolean}
     */
    protected _clickEnable: boolean = true;

    /**
     * Constructor
     * @param {ButtonBorderlessOptions} opt
     */
    public constructor(opt?: ButtonBorderlessOptions) {
        let options: ButtonBorderlessOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLAnchorElement>('<a href="#" class="text-muted"/>');

        super(options);

        this.setValue(options.title, options.icon);

        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }

        if (options.clickEnable !== undefined) {
            this.setClickEnable(options.clickEnable);
        }
    }

    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    public setValue(title?: string, icon?: string): void {
        if (title) {
            this._title = title;
        }

        if (icon) {
            this._icon = icon;
        }

        this._element.empty();

        if (this._icon !== '') {
            this._element.append(`<i class="fas ${this._icon}" />`);
        }

        if (this._title !== '') {
            if (this._icon !== '') {
                this._element.append(' ');
            }

            this._element.append(this._title);
        }
    }

    /**
     * setOnClickFn
     * @param {ButtonDefaultClickFn} onClick
     */
    public setOnClickFn(onClick: ButtonDefaultClickFn): void {
        this._element.off('click').on('click', (): void => {
            if (this._clickEnable) {
                onClick();
            }
        });
    }

    /**
     * setClickEnable
     * @param {boolean} enable
     */
    public setClickEnable(enable: boolean): void {
        this._clickEnable = enable;
    }

}
