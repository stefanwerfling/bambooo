import {Widget, WidgetOptions} from '../../Widget';

/**
 * ImageCoin options
 */
export type ImageCoinOptions = WidgetOptions & {
    symbol: string;
};

/**
 * ImageCoin (currency symbol image with a fallback)
 */
export class ImageCoin extends Widget {

    /**
     * Constructor
     * @param {ImageCoinOptions} opt
     */
    public constructor(opt: ImageCoinOptions) {
        const options: ImageCoinOptions = opt;

        const tsymbol = options.symbol.toLowerCase().replace('$', '');

        options.element = jQuery<HTMLImageElement>(`<img src="img/currency/${tsymbol}.png" width="36px" height="36px" class="img-circle elevation-2" alt="${tsymbol}">`);

        super(options);

        this._element.on('error', (): void => {
            this._element.attr('src', 'img/currency/none.png');
        });
    }

}
