"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Summernote = void 0;
const Textarea_1 = require("./Textarea");
/**
 * Summernote (WYSIWYG editor over a Textarea, uses the global summernote plugin)
 */
class Summernote extends Textarea_1.Textarea {
    /**
     * Is enable
     * @protected
     * @member {boolean}
     */
    _isEnable = true;
    /**
     * Constructor
     * @param {SummernoteOptions} opt
     */
    constructor(opt) {
        super(opt);
        this.create(false);
        if (opt?.enable !== undefined) {
            this.setEnable(opt.enable);
        }
    }
    /**
     * Create
     * @param {boolean} focus
     * @protected
     */
    create(focus) {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote({
                focus: focus
            });
        }
        else {
            console.log('Summernote: Summernote plugin not found!');
        }
    }
    /**
     * Destroy
     */
    destroy() {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote('destroy');
        }
    }
    /**
     * Get value
     * @returns {string}
     */
    getValue() {
        if (typeof this._element.summernote === 'function') {
            return this._element.summernote('code');
        }
        console.log('Summernote: Summernote plugin not found!');
        return '';
    }
    /**
     * Set value
     * @param {string} value
     */
    setValue(value) {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote('pasteHTML', value);
        }
    }
    /**
     * Set the focus
     */
    focus() {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote('focus');
        }
    }
    /**
     * Open to fullscreen
     */
    fullscreen() {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote('fullscreen.toggle');
        }
    }
    /**
     * Is fullscreen
     * @returns {boolean}
     */
    isFullscreen() {
        if (typeof this._element.summernote === 'function') {
            return this._element.summernote('fullscreen.isFullscreen');
        }
        console.log('Summernote: Summernote plugin not found!');
        return false;
    }
    /**
     * Is empty
     * @returns {boolean}
     */
    isEmpty() {
        if (typeof this._element.summernote === 'function') {
            return this._element.summernote('isEmpty');
        }
        console.log('Summernote: Summernote plugin not found!');
        return false;
    }
    /**
     * reset
     */
    reset() {
        if (typeof this._element.summernote === 'function') {
            this._element.summernote('reset');
        }
    }
    /**
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable) {
        if (typeof this._element.summernote === 'function') {
            this._isEnable = enable;
            if (this._isEnable) {
                this._element.summernote('enable');
                return;
            }
            this._element.summernote('disable');
        }
    }
    /**
     * isEnable
     * @returns {boolean}
     */
    isEnable() {
        return this._isEnable;
    }
    /**
     * Set read only
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this.setEnable(!readonly);
    }
    /**
     * Is read only
     * @returns {boolean}
     */
    isReadOnly() {
        return !this.isEnable();
    }
}
exports.Summernote = Summernote;
