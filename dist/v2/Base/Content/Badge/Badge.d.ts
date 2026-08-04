import { Widget, WidgetOptions } from '../../Widget';
/**
 * BadgeType
 */
export declare enum BadgeType {
    success = "badge-success",
    warning = "badge-warning",
    danger = "badge-danger",
    info = "badge-info",
    primary = "badge-primary",
    secondary = "badge-secondary",
    light = "badge-light",
    dark = "badge-dark",
    purple = "bg-purple",
    color_cream_red = "#DE3163",
    color_cream_rorange = "#FF7F50",
    color_cream_orange = "#FFBF00",
    color_cream_yellow = "#DFFF00",
    color_cream_green = "#9FE2BF",
    color_cream_bgreen = "#40E0D0",
    color_cream_blue = "#6495ED",
    color_cream_purpel = "#CCCCFF"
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
export declare class Badge extends Widget {
    /**
     * Constructor
     * @param {BadgeOptions} opt
     */
    constructor(opt?: BadgeOptions);
    /**
     * Set the badge text
     * @param {string} text
     */
    setText(text: string): void;
    /**
     * Return the badge text
     * @returns {string}
     */
    getText(): string;
    /**
     * Set the background color
     * @param {string} color
     */
    setColor(color: string): void;
}
