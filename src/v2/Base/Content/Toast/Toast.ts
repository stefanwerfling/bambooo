import Swal, {SweetAlertIcon, SweetAlertOptions} from 'sweetalert2';

/**
 * Toast - standalone toast service (sweetalert2 toast mixin), usable outside of a BasePage; messages are plain
 * text.
 */
export class Toast {

    /**
     * default options
     * @protected
     * @member {SweetAlertOptions}
     */
    protected static _options: SweetAlertOptions = {
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
    };

    /**
     * mixin instance
     * @protected
     * @member {typeof Swal|null}
     */
    protected static _swal: typeof Swal|null = null;

    /**
     * Change the default options (e.g. position, timer)
     * @param {SweetAlertOptions} options
     */
    public static configure(options: SweetAlertOptions): void {
        Toast._options = {...Toast._options, ...options, toast: true} as SweetAlertOptions;
        Toast._swal = null;
    }

    /**
     * Return the mixin
     * @returns {typeof Swal}
     */
    public static getSwal(): typeof Swal {
        if (Toast._swal === null) {
            Toast._swal = Swal.mixin(Toast._options);
        }

        return Toast._swal;
    }

    /**
     * Show a toast
     * @param {SweetAlertIcon} icon
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    public static async show(icon: SweetAlertIcon, title: string, text?: string): Promise<void> {
        const options: SweetAlertOptions = {icon: icon, titleText: title};

        if (text !== undefined) {
            options.text = text;
        }

        await Toast.getSwal().fire(options);
    }

    /**
     * Success toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    public static success(title: string, text?: string): Promise<void> {
        return Toast.show('success', title, text);
    }

    /**
     * Error toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    public static error(title: string, text?: string): Promise<void> {
        return Toast.show('error', title, text);
    }

    /**
     * Warning toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    public static warning(title: string, text?: string): Promise<void> {
        return Toast.show('warning', title, text);
    }

    /**
     * Info toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    public static info(title: string, text?: string): Promise<void> {
        return Toast.show('info', title, text);
    }

}
