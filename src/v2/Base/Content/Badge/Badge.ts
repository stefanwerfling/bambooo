import {Widget, WidgetOptions} from '../../Widget';

/**
 * BadgeType
 */
export enum BadgeType {
    success = 'badge-success',
    warning = 'badge-warning',
    danger = 'badge-danger',
    info = 'badge-info',
    primary = 'badge-primary',
    secondary = 'badge-secondary',
    light = 'badge-light',
    dark = 'badge-dark',
    purple = 'bg-purple',
    color_cream_red = '#DE3163',
    color_cream_rorange = '#FF7F50',
    color_cream_orange = '#FFBF00',
    color_cream_yellow = '#DFFF00',
    color_cream_green = '#9FE2BF',
    color_cream_bgreen = '#40E0D0',
    color_cream_blue = '#6495ED',
    color_cream_purpel = '#CCCCFF'
}

/**
 * Badge options
 */
export type BadgeOptions = WidgetOptions & {
    text?: string;
    type?: BadgeType;
    color?: string;
};

/**
 * Badge object
 */
export class Badge extends Widget {

    /**
     * Constructor
     * @param {BadgeOptions} opt
     */
    public constructor(opt?: BadgeOptions) {
        let options: BadgeOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<span/>');

        const type = options.type ?? BadgeType.success;
        let color = options.color;

        if (color === undefined && type.indexOf('#') !== -1) {
            color = type;
        }

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const classes = ['badge'];

        if (color === undefined) {
            classes.push(type);
        }

        options.class = classes.concat(options.class);

        super(options);

        if (options.text !== undefined) {
            this.setText(options.text);
        }

        if (color !== undefined) {
            this.setColor(color);
        }
    }

    /**
     * Set the badge text
     * @param {string} text
     */
    public setText(text: string): void {
        this._element.text(text);
    }

    /**
     * Return the badge text
     * @returns {string}
     */
    public getText(): string {
        return this._element.text();
    }

    /**
     * Set the background color
     * @param {string} color
     */
    public setColor(color: string): void {
        this._element.css({
            background: color
        });
    }

}