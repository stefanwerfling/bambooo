import { Widget, WidgetOptions } from '../../Widget';
/**
 * HeadText options
 */
export type HeadTextOptions = WidgetOptions & {
    hnum?: number;
    title?: string | JQuery;
};
/**
 * HeadText object (H head element)
 */
export declare class HeadText extends Widget {
    /**
     * Constructor
     * @param {HeadTextOptions} opt
     */
    constructor(opt?: HeadTextOptions);
    /**
     * Set title
     * @param {string|JQuery} title
     */
    setTitle(title: string | JQuery): void;
}
