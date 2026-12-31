"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileInput = void 0;
const Widget_1 = require("../../Widget");
const Lang_1 = require("../../../Lang/Lang");
/**
 * FileInput - a plain `<input type="file">` returning the chosen `File`s, with size / count / type checks
 * (no upload, no Dropzone).
 */
class FileInput extends Widget_1.Widget {
    /**
     * accept list
     * @protected
     * @member {string}
     */
    _accept = '';
    /**
     * max size in bytes
     * @protected
     * @member {number}
     */
    _maxSize = 0;
    /**
     * max file count
     * @protected
     * @member {number}
     */
    _maxFiles = 0;
    /**
     * Constructor
     * @param {FileInputOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<input type="file">');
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
    setAccept(accept) {
        this._accept = accept;
        if (accept === '') {
            this._element.removeAttr('accept');
        }
        else {
            this._element.attr('accept', accept);
        }
    }
    /**
     * Set the change callback
     * @param {FileInputChangeFn|null} onChangeFn
     */
    setChangeFn(onChangeFn) {
        this._element.off('change.bambooo');
        if (onChangeFn !== null) {
            this._element.on('change.bambooo', () => {
                onChangeFn(this.getFiles());
            });
        }
    }
    /**
     * Return the chosen files
     * @returns {File[]}
     */
    getFiles() {
        const input = this._element[0];
        return input.files === null ? [] : Array.from(input.files);
    }
    /**
     * Remove the chosen files
     */
    clear() {
        this._element.val('');
    }
    /**
     * A file matches the accept list (extensions, exact or wildcard MIME types)
     * @param {File} file
     * @returns {boolean}
     */
    isAccepted(file) {
        if (this._accept.trim() === '') {
            return true;
        }
        const name = file.name.toLowerCase();
        const type = file.type.toLowerCase();
        return this._accept.split(',').map((a) => a.trim().toLowerCase()).some((a) => {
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
    validate(files = this.getFiles()) {
        if (this._maxFiles > 0 && files.length > this._maxFiles) {
            return Lang_1.Lang.t('At most %s files', this._maxFiles);
        }
        for (const file of files) {
            if (!this.isAccepted(file)) {
                return Lang_1.Lang.t('File type not allowed: %s', file.name);
            }
            if (this._maxSize > 0 && file.size > this._maxSize) {
                return Lang_1.Lang.t('File too large: %s', file.name);
            }
        }
        return null;
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        if (readonly) {
            this._element.attr('disabled', 'disabled');
        }
        else {
            this._element.removeAttr('disabled');
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return this._element.is('[disabled=disabled]');
    }
}
exports.FileInput = FileInput;
