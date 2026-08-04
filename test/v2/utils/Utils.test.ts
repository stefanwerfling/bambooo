import {ImageCoin} from '../../../src/v2/Base/Content/Image/ImageCoin';
import {UtilColor} from '../../../src/v2/Base/Utils/UtilColor';
import {UtilNumber} from '../../../src/v2/Base/Utils/UtilNumber';
import {UtilShorname} from '../../../src/v2/Base/Utils/UtilShorname';

/**
 * UtilColor
 */
describe('UtilColor', (): void => {

    test('getColor is a deterministic hex color', (): void => {
        const a = UtilColor.getColor('Alice');
        const b = UtilColor.getColor('Alice');
        const c = UtilColor.getColor('Bob');

        expect(a).toMatch(/^#[0-9a-f]{6}$/);
        expect(a).toBe(b);
        expect(a).not.toBe(c);
    });

    test('getContrastYIQ returns black/white', (): void => {
        expect(UtilColor.getContrastYIQ('#ffffff')).toBe('black');
        expect(UtilColor.getContrastYIQ('#000000')).toBe('white');
        expect(UtilColor.getContrastYIQ(42)).toBe('black');
    });

});

/**
 * UtilNumber
 */
describe('UtilNumber', (): void => {

    test('getNumber parses or falls back', (): void => {
        expect(UtilNumber.getNumber('42')).toBe(42);
        expect(UtilNumber.getNumber('not-a-number')).toBe(0);
        expect(UtilNumber.getNumber('nope', 7)).toBe(7);
    });

});

/**
 * UtilShorname
 */
describe('UtilShorname', (): void => {

    test('getShortname builds initials', (): void => {
        expect(UtilShorname.getShortname('John Doe')).toBe('JD');
        expect(UtilShorname.getShortname('Alice')).toBe('A');
    });

});

/**
 * ImageCoin
 */
describe('ImageCoin', (): void => {

    test('builds a currency image with a normalized symbol', (): void => {
        const coin = new ImageCoin({symbol: '$BTC'});

        expect(coin.getElement().is('img')).toBe(true);
        expect(coin.getElement().attr('src')).toBe('img/currency/btc.png');
        expect(coin.getElement().attr('alt')).toBe('btc');
        expect(coin.getElement().hasClass('img-circle')).toBe(true);
    });

});
