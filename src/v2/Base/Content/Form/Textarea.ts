import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Textarea options
 */
export type TextareaOptions = WidgetOptions & {
    placeholder?: string;
    rows?: number;
    value?: string;
    readOnly?: boolean;
};

/**
 * Textarea form element.
 */
export class Textarea extends Widget implements IReadOnly {

    /**
     * Constructor
     * @param {TextareaOptions} opt
     */
    public constructor(opt?: TextareaOptions) {
        let options: TextareaOptions = {};

        if (opt) {
            options = opt;
        }

        const rows = options.rows ?? 3;

        options.element = jQuery<HTMLTextAreaElement>(`<textarea rows="${rows}"></textarea>`);

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['form-control'].concat(options.class);

        super(options);

        if (options.placeholder !== undefined) {
            this.setPlaceholder(options.placeholder);
        }

        if (options.value !== undefined) {
            this.setValue(options.value);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Set the placeholder.
     * @param {string} placeholder
     */
    public setPlaceholder(placeholder: string): void {
        this._element.attr('placeholder', placeholder);
    }

    /**
     * Set the value to Textarea.
     * @param {string} value
     */
    public setValue(value: string): void {
        this._element.val(value);
    }

    /**
     * Return the value from Textarea.
     * @returns {string}
     */
    public getValue(): string {
        return this._element.val() as string;
    }

    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    public setReadOnly(readonly: boolean): void {
        if (readonly) {
            this._element.attr('disabled', 'disabled');
        } else {
            this._element.removeAttr('disabled');
        }
    }

    /**
     * isReadOnly
     * @returns {boolean}
     */
    public isReadOnly(): boolean {
        return this._element.is('[disabled=disabled]');
    }

}
