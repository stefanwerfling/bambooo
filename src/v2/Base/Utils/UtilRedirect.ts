/**
 * UtilRedirect
 */
export class UtilRedirect {

    /**
     * Redirect to a URL
     * @param {string} url
     */
    public static redirect(url: string): void {
        window.location.replace(url);
    }

    /**
     * Redirect to the default login page
     * @param {string} loginUrl - Default '/login.html'
     */
    public static toLogin(loginUrl: string = '/login.html'): void {
        UtilRedirect.redirect(loginUrl);
    }

}
