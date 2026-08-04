"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UtilAvatarGenerator = void 0;
/**
 * UtilAvatarGenerator
 */
class UtilAvatarGenerator {
    /**
     * Generate an avatar image
     * @param {string} text - Name for the avatar (username)
     * @param {string} foregroundColor
     * @param {string} backgroundColor
     * @returns {string} - Base64 URL for the image src
     */
    static generateAvatar(text, foregroundColor, backgroundColor) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 200;
        canvas.height = 200;
        if (context) {
            // Draw background
            context.fillStyle = backgroundColor;
            context.fillRect(0, 0, canvas.width, canvas.height);
            // Draw text
            context.font = 'bold 100px Assistant';
            context.fillStyle = foregroundColor;
            context.textAlign = 'center';
            context.textBaseline = 'middle';
            context.fillText(text, canvas.width / 2, canvas.height / 2);
        }
        return canvas.toDataURL('image/png');
    }
}
exports.UtilAvatarGenerator = UtilAvatarGenerator;
