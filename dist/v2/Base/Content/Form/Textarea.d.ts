import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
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
export declare class Textarea extends Widget implements IReadOnly {
    /**
     * Constructor
     * @param {TextareaOptions} opt
     */
    constructor(opt?: TextareaOptions);
    /**
     * Set the change callback, called on every edit (input and change events)
     * @param {TextareaChangeFn|null} onChangeFn
     */
    setChangeFn(onChangeFn: TextareaChangeFn | null): void;
    /**
     * Set the placeholder.
     * @param {string} placeholder
     */
    setPlaceholder(placeholder: string): void;
    /**
     * Set the value to Textarea.
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Return the value from Textarea.
     * @returns {string}
     */
    getValue(): string;
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
