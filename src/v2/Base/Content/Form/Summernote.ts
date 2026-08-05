import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {Textarea, TextareaOptions} from './Textarea';

/**
 * Summernote options
 */
export type SummernoteOptions = TextareaOptions & {
    enable?: boolean;
};

/**
 * Summernote (WYSIWYG editor over a Textarea, uses the global summernote plugin)
 */
export class Summernote extends Textarea implements IReadOnly {

    /**
     * Is enable
     * @protected
     * @member {boolean}
     */
    protected _isEnable: boolean = true;

    /**
     * Constructor
     * @param {SummernoteOptions} opt
     */
    public constructor(opt?: SummernoteOptions) {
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
    protected create(focus: boolean): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote({
                focus: focus
            });
        } else {
            console.log('Summernote: Summernote plugin not found!');
        }
    }

    /**
     * Destroy
     */
    public destroy(): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote('destroy');
        }
    }

    /**
     * Get value
     * @returns {string}
     */
    public override getValue(): string {
        if (typeof (this._element as any).summernote === 'function') {
            return (this._element as any).summernote('code');
        }

        console.log('Summernote: Summernote plugin not found!');

        return '';
    }

    /**
     * Set value
     * @param {string} value
     */
    public override setValue(value: string): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote('pasteHTML', value);
        }
    }

    /**
     * Set the focus
     */
    public focus(): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote('focus');
        }
    }

    /**
     * Open to fullscreen
     */
    public fullscreen(): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote('fullscreen.toggle');
        }
    }

    /**
     * Is fullscreen
     * @returns {boolean}
     */
    public isFullscreen(): boolean {
        if (typeof (this._element as any).summernote === 'function') {
            return (this._element as any).summernote('fullscreen.isFullscreen');
        }

        console.log('Summernote: Summernote plugin not found!');

        return false;
    }

    /**
     * Is empty
     * @returns {boolean}
     */
    public isEmpty(): boolean {
        if (typeof (this._element as any).summernote === 'function') {
            return (this._element as any).summernote('isEmpty');
        }

        console.log('Summernote: Summernote plugin not found!');

        return false;
    }

    /**
     * reset
     */
    public reset(): void {
        if (typeof (this._element as any).summernote === 'function') {
            (this._element as any).summernote('reset');
        }
    }

    /**
     * setEnable
     * @param {boolean} enable
     */
    public setEnable(enable: boolean): void {
        if (typeof (this._element as any).summernote === 'function') {
            this._isEnable = enable;

            if (this._isEnable) {
                (this._element as any).summernote('enable');
                return;
            }

            (this._element as any).summernote('disable');
        }
    }

    /**
     * isEnable
     * @returns {boolean}
     */
    public isEnable(): boolean {
        return this._isEnable;
    }

    /**
     * Set read only
     * @param {boolean} readonly
     */
    public override setReadOnly(readonly: boolean): void {
        this.setEnable(!readonly);
    }

    /**
     * Is read only
     * @returns {boolean}
     */
    public override isReadOnly(): boolean {
        return !this.isEnable();
    }

}
