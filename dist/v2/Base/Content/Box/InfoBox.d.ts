import { ComponentContent } from '../../Component';
import { Widget, WidgetOptions } from '../../Widget';
import { IconFa } from '../Icon/Icon';
/**
 * InfoBoxBg
 */
export declare enum InfoBoxBg {
    none = "",
    light = "bg-light",
    success = "bg-success",
    warning = "bg-warning",
    info = "bg-info"
}
/**
 * InfoBoxMb
 */
export declare enum InfoBoxMb {
    none = "",
    mb3 = "mb-3"
}
/**
 * InfoBox options
 */
export type InfoBoxOptions = WidgetOptions & {
    bg?: InfoBoxBg;
    mb?: InfoBoxMb;
    /**
     * info box icon
     * @member {IconFa}
     */
    icon?: IconFa;
    /**
     * info box icon background
     * @member {InfoBoxBg}
     */
    iconBg?: InfoBoxBg;
    /**
     * info box text content
     * @member {ComponentContent}
     */
    text?: ComponentContent;
    /**
     * info box number content
     * @member {ComponentContent}
     */
    number?: ComponentContent;
};
/**
 * InfoBox object
 */
export declare class InfoBox extends Widget {
    /**
     * infobox content element
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    protected _contentElement: JQuery<HTMLDivElement> | null;
    /**
     * infobox text element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _textElement: JQuery<HTMLSpanElement> | null;
    /**
     * infobox number element
     * @protected
     * @member {JQuery<HTMLSpanElement>|null}
     */
    protected _numberElement: JQuery<HTMLSpanElement> | null;
    /**
     * Constructor
     * @param {InfoBoxOptions} opt
     */
    constructor(opt?: InfoBoxOptions);
    /**
     * setIcon
     * @param {IconFa} symbole
     * @param {InfoBoxBg} bg
     */
    setIcon(symbole: IconFa, bg: InfoBoxBg): void;
    /**
     * Return the content element
     * @returns {JQuery<HTMLDivElement>}
     */
    getContentElement(): JQuery<HTMLDivElement>;
    /**
     * Return the text element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getTextElement(): JQuery<HTMLSpanElement>;
    /**
     * Get number element
     * @returns {JQuery<HTMLSpanElement>}
     */
    getNumberElement(): JQuery<HTMLSpanElement>;
}
