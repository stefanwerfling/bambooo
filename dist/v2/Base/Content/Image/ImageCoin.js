"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageCoin = void 0;
const Widget_1 = require("../../Widget");
/**
 * ImageCoin (currency symbol image with a fallback)
 */
class ImageCoin extends Widget_1.Widget {
    /**
     * Constructor
     * @param {ImageCoinOptions} opt
     */
    constructor(opt) {
        const options = opt;
        const tsymbol = options.symbol.toLowerCase().replace('$', '');
        options.element = jQuery(`<img src="img/currency/${tsymbol}.png" width="36px" height="36px" class="img-circle elevation-2" alt="${tsymbol}">`);
        super(options);
        this._element.on('error', () => {
            this._element.attr('src', 'img/currency/none.png');
        });
    }
}
exports.ImageCoin = ImageCoin;
