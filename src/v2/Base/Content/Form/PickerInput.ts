import {TypedValueInput, TypedValueInputOptions} from './TypedValueInput.js';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * Called by a {@link PickerInput} to hand the chosen value back.
 * @template T
 */
export type PickerAcceptFn<T> = (value: T|null) => void;

/**
 * Picker request handler: receives the current value and an accept callback the
 * picker calls with the new value.
 * @template T
 */
export type PickerRequestFn<T> = (current: T|null, accept: PickerAcceptFn<T>) => void;

/**
 * PickerInput options
 * @template T
 */
export type PickerInputOptions<T> = TypedValueInputOptions<T> & {

    /**
     * Font Awesome icon class for the picker button. Default: 'fa-ellipsis-h'.
     * @member {string}
     */
    buttonIcon?: string;

    /**
     * `title` attribute for the picker button.
     * @member {string}
     */
    buttonTitle?: string;

    /**
     * Read-only state (disables the picker button).
     * @member {boolean}
     */
    readOnly?: boolean;

    /**
     * Picker request handler invoked when the button is clicked.
     * @member {PickerRequestFn<T>}
     */
    onRequest?: PickerRequestFn<T>;
};

/**
 * PickerInput — a {@link TypedValueInput} plus an "open picker" button.
 *
 * The read-only display shows the current value; the value can only be changed
 * through the picker the parent wires via {@link setOnRequestPicker} (or the
 * `onRequest` option). Domain-free: the picker itself and the value type are
 * supplied by the caller. Generalized from mwpa's LocationPickerInput.
 * @template T
 */
export class PickerInput<T> extends TypedValueInput<T> {

    /**
     * picker button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    protected _button: JQuery<HTMLButtonElement>;

    /**
     * picker request handler
     * @protected
     * @member {PickerRequestFn<T>|null}
     */
    protected _onRequest: PickerRequestFn<T>|null = null;

    /**
     * read-only state
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean = false;

    /**
     * Constructor
     * @param {PickerInputOptions<T>} opt
     */
    public constructor(opt?: PickerInputOptions<T>) {
        let options: PickerInputOptions<T> = {};

        if (opt) {
            options = opt;
        }

        super(options);

        const icon = options.buttonIcon ?? 'fa-ellipsis-h';
        const title = options.buttonTitle !== undefined ? ` title="${UtilHtml.escape(options.buttonTitle)}"` : '';

        this._button = jQuery<HTMLButtonElement>(`<button class="btn btn-default" type="button" tabindex="-1"${title}><i class="fa ${icon}"></i></button>`).appendTo(this._element);

        this._button.on('click', (): void => {
            if (this._readOnly || this._onRequest === null) {
                return;
            }

            this._onRequest(this._value, (value): void => {
                this.setValue(value);
            });
        });

        if (options.onRequest !== undefined) {
            this.setOnRequestPicker(options.onRequest);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Set the picker request handler.
     * @param {PickerRequestFn<T>} onRequest
     */
    public setOnRequestPicker(onRequest: PickerRequestFn<T>): void {
        this._onRequest = onRequest;
    }

    /**
     * Set the read-only state (disables the picker button).
     * @param {boolean} readOnly
     */
    public setReadOnly(readOnly: boolean): void {
        this._readOnly = readOnly;
        this._button.prop('disabled', readOnly);
    }

    /**
     * Return the picker button element.
     * @returns {JQuery<HTMLButtonElement>}
     */
    public getButtonElement(): JQuery<HTMLButtonElement> {
        return this._button;
    }

}
