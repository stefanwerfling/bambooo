import Swal, { SweetAlertIcon, SweetAlertOptions } from 'sweetalert2';
/**
 * Toast - standalone toast service (sweetalert2 toast mixin), usable outside of a BasePage; messages are plain
 * text.
 */
export declare class Toast {
    /**
     * default options
     * @protected
     * @member {SweetAlertOptions}
     */
    protected static _options: SweetAlertOptions;
    /**
     * mixin instance
     * @protected
     * @member {typeof Swal|null}
     */
    protected static _swal: typeof Swal | null;
    /**
     * Change the default options (e.g. position, timer)
     * @param {SweetAlertOptions} options
     */
    static configure(options: SweetAlertOptions): void;
    /**
     * Return the mixin
     * @returns {typeof Swal}
     */
    static getSwal(): typeof Swal;
    /**
     * Show a toast
     * @param {SweetAlertIcon} icon
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static show(icon: SweetAlertIcon, title: string, text?: string): Promise<void>;
    /**
     * Success toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static success(title: string, text?: string): Promise<void>;
    /**
     * Error toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static error(title: string, text?: string): Promise<void>;
    /**
     * Warning toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static warning(title: string, text?: string): Promise<void>;
    /**
     * Info toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static info(title: string, text?: string): Promise<void>;
}
