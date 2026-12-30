import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { Widget, WidgetOptions } from '../../Widget';
/**
 * FileInput change callback
 */
export type FileInputChangeFn = (files: File[]) => void;
/**
 * FileInput options
 */
export type FileInputOptions = WidgetOptions & {
    /**
     * accept attribute, e.g. 'image/*,.pdf'
     */
    accept?: string;
    /**
     * allow several files
     */
    multiple?: boolean;
    /**
     * max. size of one file in bytes (0 = no limit)
     */
    maxSize?: number;
    /**
     * max. number of files (0 = no limit)
     */
    maxFiles?: number;
    change?: FileInputChangeFn;
    readOnly?: boolean;
};
/**
 * FileInput - a plain `<input type="file">` returning the chosen `File`s, with size / count / type checks
 * (no upload, no Dropzone).
 */
export declare class FileInput extends Widget implements IReadOnly {
    /**
     * accept list
     * @protected
     * @member {string}
     */
    protected _accept: string;
    /**
     * max size in bytes
     * @protected
     * @member {number}
     */
    protected _maxSize: number;
    /**
     * max file count
     * @protected
     * @member {number}
     */
    protected _maxFiles: number;
    /**
     * Constructor
     * @param {FileInputOptions} opt
     */
    constructor(opt?: FileInputOptions);
    /**
     * Set the accept list
     * @param {string} accept
     */
    setAccept(accept: string): void;
    /**
     * Set the change callback
     * @param {FileInputChangeFn|null} onChangeFn
     */
    setChangeFn(onChangeFn: FileInputChangeFn | null): void;
    /**
     * Return the chosen files
     * @returns {File[]}
     */
    getFiles(): File[];
    /**
     * Remove the chosen files
     */
    clear(): void;
    /**
     * A file matches the accept list (extensions, exact or wildcard MIME types)
     * @param {File} file
     * @returns {boolean}
     */
    isAccepted(file: File): boolean;
    /**
     * Check files against the limits; returns the first problem or null
     * @param {File[]} files default: the chosen files
     * @returns {string|null}
     */
    validate(files?: File[]): string | null;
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
