import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * Textarea change callback (on every edit)
 */
export type TextareaChangeFn = (value: string) => void;

/**
 * Textarea options
 */
export type TextareaOptions = WidgetOptions & {
    placeholder?: string;
    rows?: number;
    value?: string;
    readOnly?: boolean;
    change?: TextareaChangeFn;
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

        if (options.change !== undefined) {
            this.setChangeFn(options.change);
        }
    }

    /**
     * Set the change callback, called on every edit (input and change events)
     * @param {TextareaChangeFn|null} onChangeFn
     */
    public setChangeFn(onChangeFn: TextareaChangeFn|null): void {
        this._element.off('input.bambooo change.bambooo');

        if (onChangeFn !== null) {
            this._element.on('input.bambooo change.bambooo', (): void => {
                onChangeFn(this.getValue());
            });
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
