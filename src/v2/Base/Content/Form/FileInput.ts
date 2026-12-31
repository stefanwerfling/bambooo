import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Widget, WidgetOptions} from '../../Widget';
import {Lang} from '../../../Lang/Lang';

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
export class FileInput extends Widget implements IReadOnly {

    /**
     * accept list
     * @protected
     * @member {string}
     */
    protected _accept: string = '';

    /**
     * max size in bytes
     * @protected
     * @member {number}
     */
    protected _maxSize: number = 0;

    /**
     * max file count
     * @protected
     * @member {number}
     */
    protected _maxFiles: number = 0;

    /**
     * Constructor
     * @param {FileInputOptions} opt
     */
    public constructor(opt?: FileInputOptions) {
        let options: FileInputOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLInputElement>('<input type="file">');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['form-control'].concat(options.class);

        super(options);

        if (options.accept !== undefined) {
            this.setAccept(options.accept);
        }

        if (options.multiple === true) {
            this._element.attr('multiple', 'multiple');
        }

        this._maxSize = options.maxSize ?? 0;
        this._maxFiles = options.maxFiles ?? 0;

        if (options.change !== undefined) {
            this.setChangeFn(options.change);
        }

        if (options.readOnly !== undefined) {
            this.setReadOnly(options.readOnly);
        }
    }

    /**
     * Set the accept list
     * @param {string} accept
     */
    public setAccept(accept: string): void {
        this._accept = accept;

        if (accept === '') {
            this._element.removeAttr('accept');
        } else {
            this._element.attr('accept', accept);
        }
    }

    /**
     * Set the change callback
     * @param {FileInputChangeFn|null} onChangeFn
     */
    public setChangeFn(onChangeFn: FileInputChangeFn|null): void {
        this._element.off('change.bambooo');

        if (onChangeFn !== null) {
            this._element.on('change.bambooo', (): void => {
                onChangeFn(this.getFiles());
            });
        }
    }

    /**
     * Return the chosen files
     * @returns {File[]}
     */
    public getFiles(): File[] {
        const input = this._element[0] as HTMLInputElement;

        return input.files === null ? [] : Array.from(input.files);
    }

    /**
     * Remove the chosen files
     */
    public clear(): void {
        this._element.val('');
    }

    /**
     * A file matches the accept list (extensions, exact or wildcard MIME types)
     * @param {File} file
     * @returns {boolean}
     */
    public isAccepted(file: File): boolean {
        if (this._accept.trim() === '') {
            return true;
        }

        const name = file.name.toLowerCase();
        const type = file.type.toLowerCase();

        return this._accept.split(',').map((a: string): string => a.trim().toLowerCase()).some((a: string): boolean => {
            if (a === '') {
                return false;
            }

            if (a.startsWith('.')) {
                return name.endsWith(a);
            }

            if (a.endsWith('/*')) {
                return type.startsWith(a.slice(0, -1));
            }

            return type === a;
        });
    }

    /**
     * Check files against the limits; returns the first problem or null
     * @param {File[]} files default: the chosen files
     * @returns {string|null}
     */
    public validate(files: File[] = this.getFiles()): string|null {
        if (this._maxFiles > 0 && files.length > this._maxFiles) {
            return Lang.t('At most %s files', this._maxFiles);
        }

        for (const file of files) {
            if (!this.isAccepted(file)) {
                return Lang.t('File type not allowed: %s', file.name);
            }

            if (this._maxSize > 0 && file.size > this._maxSize) {
                return Lang.t('File too large: %s', file.name);
            }
        }

        return null;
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
