import {Button, ButtonOptions, ButtonShape, ButtonType} from '../Form/Button';
import {ButtonClass} from './ButtonClass';

/**
 * ButtonDefaultType
 */
export enum ButtonDefaultType {
    none = '',
    small = 'btn-sm'
}

/**
 * Button default Position
 */
export enum ButtonDefaultPosition {
    left = '',
    right = 'float-right'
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
export class ButtonDefault extends Button {

    /**
     * class
     * @protected
     * @member {ButtonClass}
     */
    protected _class: ButtonClass = ButtonClass.default;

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
     * Constructor
     * @param {ButtonDefaultOptions} opt
     */
    public constructor(opt?: ButtonDefaultOptions) {
        let options: ButtonDefaultOptions = {};

        if (opt) {
            options = opt;
        }

        options.type = ButtonType.default;

        const btnClass = options.btnClass ?? ButtonClass.default;
        options.btnClass = btnClass;

        if (options.shape === undefined) {
            options.shape = ButtonDefaultType.small as unknown as ButtonShape;
        }

        const position = options.position ?? ButtonDefaultPosition.left;

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        if (position !== ButtonDefaultPosition.left) {
            options.class = [position, ...options.class];
        }

        super(options);

        this._class = btnClass;
        this.setValue(options.title, options.icon);
    }

    /**
     * Set value
     * @param {string} title
     * @param {string} icon
     */
    public setValue(title?: string, icon?: string): void {
        if (title !== undefined) {
            this._title = title;
        }

        if (icon !== undefined) {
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
     * Set button class
     * @param {ButtonClass} btnClass
     */
    public setBtnClass(btnClass: ButtonClass = ButtonClass.default): void {
        this._element.removeClass(this._class);
        this._element.addClass(btnClass);
        this._class = btnClass;
    }

}