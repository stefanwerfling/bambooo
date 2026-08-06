import { Widget, WidgetOptions } from '../../Widget';
/**
 * BadgeType
 */
export declare enum BadgeType {
    success = "text-bg-success",
    warning = "text-bg-warning",
    danger = "text-bg-danger",
    info = "text-bg-info",
    primary = "text-bg-primary",
    secondary = "text-bg-secondary",
    light = "text-bg-light",
    dark = "text-bg-dark",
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
