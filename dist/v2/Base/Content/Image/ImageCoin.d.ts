import { Widget, WidgetOptions } from '../../Widget';
/**
 * ImageCoin options
 */
export type ImageCoinOptions = WidgetOptions & {
    symbol: string;
};
/**
 * ImageCoin (currency symbol image with a fallback)
 */
export declare class ImageCoin extends Widget {
    /**
     * Constructor
     * @param {ImageCoinOptions} opt
     */
    constructor(opt: ImageCoinOptions);
}
