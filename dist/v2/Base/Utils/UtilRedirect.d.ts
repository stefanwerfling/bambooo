/**
 * UtilRedirect
 */
export declare class UtilRedirect {
    /**
     * Redirect to a URL
     * @param {string} url
     */
    static redirect(url: string): void;
    /**
     * Redirect to the default login page
     * @param {string} loginUrl - Default '/login.html'
     */
    static toLogin(loginUrl?: string): void;
}
