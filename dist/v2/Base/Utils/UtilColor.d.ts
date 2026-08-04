/**
 * Help util for color
 */
export declare class UtilColor {
    /**
     * Return a color for the given text (hash the text to a color)
     * @param {string} text
     * @returns {string}
     */
    static getColor(text: string): string;
    /**
     * Return the right contrast for the given color (black or white)
     * @param {unknown} hexcolor - With format #000000
     * @returns {string}
     */
    static getContrastYIQ(hexcolor: unknown): string;
}
