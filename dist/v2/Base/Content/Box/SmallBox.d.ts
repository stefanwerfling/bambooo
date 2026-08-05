import { Widget, WidgetOptions } from '../../Widget';
/**
 * SmallBoxBg
 */
export declare enum SmallBoxBg {
    info = "bg-info",
    success = "bg-success",
    warning = "bg-warning",
    danger = "bg-danger"
}
/**
 * SmallBox options
 */
export type SmallBoxOptions = WidgetOptions & {
    bg?: SmallBoxBg;
    /**
     * h3 text
     * @member {string}
     */
    h3Text?: string;
    /**
     * h3 sup text
     * @member {string}
     */
    h3Sup?: string;
    /**
     * paragraph text
     * @member {string}
     */
    text?: string;
    /**
     * footer link text
     * @member {string}
     */
    footTextLink?: string;
    /**
     * icon class
     * @member {string}
     */
    icon?: string;
};
/**
 * SmallBox object
 */
export declare class SmallBox extends Widget {
    /**
     * Small box background
     * @protected
     * @member {SmallBoxBg|null}
     */
    protected _bg: SmallBoxBg | null;
    /**
     * Inner element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _innerElement: JQuery<HTMLDivElement>;
    /**
     * Icon element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _iconElement: JQuery<HTMLDivElement>;
    /**
     * Footer element
     * @protected
     * @member {JQuery<HTMLAnchorElement>}
     */
    protected _footerElement: JQuery<HTMLAnchorElement>;
    /**
     * h3 element
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    protected _h3Element: JQuery<HTMLHeadingElement>;
    /**
     * p element
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    protected _pElement: JQuery<HTMLElement>;
    /**
     * Constructor
     * @param {SmallBoxOptions} opt
     */
    constructor(opt?: SmallBoxOptions);
    /**
     * Set box background
     * @param {SmallBoxBg} bg
     */
    setBoxBg(bg: SmallBoxBg): void;
    /**
     * Get box background
     * @returns {SmallBoxBg}
     */
    getBoxBg(): SmallBoxBg;
    /**
     * Set H3 text
     * @param {string} text
     */
    setH3Text(text: string): void;
    /**
     * Set H3 sup
     * @param {string} text
     */
    setH3Sup(text: string): void;
    /**
     * Set text
     * @param {string} text
     */
    setText(text: string): void;
    /**
     * Set foot text link
     * @param {string} text
     */
    setFootTextLink(text: string): void;
    /**
     * Set icon
     * @param {string} iconClass
     */
    setIcon(iconClass: string): void;
}
