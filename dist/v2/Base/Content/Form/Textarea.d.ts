import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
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
export declare class Textarea extends Widget implements IReadOnly {
    /**
     * Constructor
     * @param {TextareaOptions} opt
     */
    constructor(opt?: TextareaOptions);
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
