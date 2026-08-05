import { TypedValueInput, TypedValueInputOptions } from './TypedValueInput.js';
/**
 * Called by a {@link PickerInput} to hand the chosen value back.
 * @template T
 */
export type PickerAcceptFn<T> = (value: T | null) => void;
/**
 * Picker request handler: receives the current value and an accept callback the
 * picker calls with the new value.
 * @template T
 */
export type PickerRequestFn<T> = (current: T | null, accept: PickerAcceptFn<T>) => void;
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
export declare class PickerInput<T> extends TypedValueInput<T> {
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
    protected _onRequest: PickerRequestFn<T> | null;
    /**
     * read-only state
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * Constructor
     * @param {PickerInputOptions<T>} opt
     */
    constructor(opt?: PickerInputOptions<T>);
    /**
     * Set the picker request handler.
     * @param {PickerRequestFn<T>} onRequest
     */
    setOnRequestPicker(onRequest: PickerRequestFn<T>): void;
    /**
     * Set the read-only state (disables the picker button).
     * @param {boolean} readOnly
     */
    setReadOnly(readOnly: boolean): void;
    /**
     * Return the picker button element.
     * @returns {JQuery<HTMLButtonElement>}
     */
    getButtonElement(): JQuery<HTMLButtonElement>;
}
