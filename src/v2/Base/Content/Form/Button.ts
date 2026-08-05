import {Widget, WidgetOptions} from '../../Widget';
import {ButtonClass} from '../Button/ButtonClass';

/**
 * ButtonType
 */
export enum ButtonType {
    default = 'default',
    borderless = 'borderless',
    cardCollapse = 'cardCollapse'
}

/**
 * Button Shape
 */
export enum ButtonShape {
    none = '',
    lg = 'btn-lg',
    sm = 'btn-sm',
    xs = 'btn-xs',
    flat = 'btn-flat',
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
    shape?: ButtonShape|string;
    click?: ButtonClickFn;
    clickEnable?: boolean;
    disabled?: boolean;
};

/**
 * Button object
 */
export class Button extends Widget {

    /**
     * click enable
     * @protected
     * @member {boolean}
     */
    protected _clickEnable: boolean = true;

    /**
     * Constructor
     * @param {ButtonOptions} opt
     */
    public constructor(opt?: ButtonOptions) {
        let options: ButtonOptions = {};

        if (opt) {
            options = opt;
        }

        const type = options.type ?? ButtonType.default;
        const btnClass = options.btnClass ?? ButtonClass.default;
        const shape = options.shape ?? ButtonShape.none;

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const classes: string[] = [];

        switch (type) {
            case ButtonType.borderless:
                options.element = jQuery<HTMLAnchorElement>('<a href="#"/>');
                classes.push('text-muted');
                break;

            case ButtonType.cardCollapse:
                options.element = jQuery<HTMLButtonElement>(
                    '<button type="button" data-card-widget="collapse"><i class="fas fa-plus"></i></button>'
                );
                classes.push('btn', 'btn-tool');
                break;

            default:
                options.element = jQuery<HTMLButtonElement>('<button type="button"/>');
                classes.push('btn', btnClass);

                if (shape !== ButtonShape.none && shape !== '') {
                    classes.push(`${shape}`);
                }
        }

        options.class = classes.concat(options.class);

        super(options);

        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }

        if (options.clickEnable !== undefined) {
            this.setClickEnable(options.clickEnable);
        }

        if (options.disabled !== undefined) {
            this.setDisabled(options.disabled);
        }
    }

    /**
     * setOnClickFn
     * @param {ButtonClickFn} onClick
     */
    public setOnClickFn(onClick: ButtonClickFn): void {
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

    /**
     * setDisabled
     * @param {boolean} disable
     */
    public setDisabled(disable: boolean): void {
        this.setClickEnable(!disable);

        if (disable) {
            this._element.addClass('disabled');
        } else {
            this._element.removeClass('disabled');
        }
    }

}