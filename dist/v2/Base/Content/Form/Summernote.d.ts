import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Textarea, TextareaOptions } from './Textarea';
/**
 * Summernote options
 */
export type SummernoteOptions = TextareaOptions & {
    enable?: boolean;
};
/**
 * Summernote (WYSIWYG editor over a Textarea, uses the global summernote plugin)
 */
export declare class Summernote extends Textarea implements IReadOnly {
    /**
     * Is enable
     * @protected
     * @member {boolean}
     */
    protected _isEnable: boolean;
    /**
     * Constructor
     * @param {SummernoteOptions} opt
     */
    constructor(opt?: SummernoteOptions);
    /**
     * Create
     * @param {boolean} focus
     * @protected
     */
    protected create(focus: boolean): void;
    /**
     * Destroy
     */
    destroy(): void;
    /**
     * Get value
     * @returns {string}
     */
    getValue(): string;
    /**
     * Set value
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Set the focus
     */
    focus(): void;
    /**
     * Open to fullscreen
     */
    fullscreen(): void;
    /**
     * Is fullscreen
     * @returns {boolean}
     */
    isFullscreen(): boolean;
    /**
     * Is empty
     * @returns {boolean}
     */
    isEmpty(): boolean;
    /**
     * reset
     */
    reset(): void;
    /**
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable: boolean): void;
    /**
     * isEnable
     * @returns {boolean}
     */
    isEnable(): boolean;
    /**
     * Set read only
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * Is read only
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
