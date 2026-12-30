"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Toast = void 0;
const sweetalert2_1 = __importDefault(require("sweetalert2"));
/**
 * Toast - standalone toast service (sweetalert2 toast mixin), usable outside of a BasePage; messages are plain
 * text.
 */
class Toast {
    /**
     * default options
     * @protected
     * @member {SweetAlertOptions}
     */
    static _options = {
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
    static _swal = null;
    /**
     * Change the default options (e.g. position, timer)
     * @param {SweetAlertOptions} options
     */
    static configure(options) {
        Toast._options = { ...Toast._options, ...options, toast: true };
        Toast._swal = null;
    }
    /**
     * Return the mixin
     * @returns {typeof Swal}
     */
    static getSwal() {
        if (Toast._swal === null) {
            Toast._swal = sweetalert2_1.default.mixin(Toast._options);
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
    static async show(icon, title, text) {
        const options = { icon: icon, titleText: title };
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
    static success(title, text) {
        return Toast.show('success', title, text);
    }
    /**
     * Error toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static error(title, text) {
        return Toast.show('error', title, text);
    }
    /**
     * Warning toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static warning(title, text) {
        return Toast.show('warning', title, text);
    }
    /**
     * Info toast
     * @param {string} title
     * @param {string} text
     * @returns {Promise<void>}
     */
    static info(title, text) {
        return Toast.show('info', title, text);
    }
}
exports.Toast = Toast;
