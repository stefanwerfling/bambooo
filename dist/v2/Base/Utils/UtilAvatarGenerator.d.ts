/**
 * UtilAvatarGenerator
 */
export declare class UtilAvatarGenerator {
    /**
     * Generate an avatar image
     * @param {string} text - Name for the avatar (username)
     * @param {string} foregroundColor
     * @param {string} backgroundColor
     * @returns {string} - Base64 URL for the image src
     */
    static generateAvatar(text: string, foregroundColor: string, backgroundColor: string): string;
}
