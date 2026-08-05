import {Component, ComponentContent} from '../../Component';
import {Widget, WidgetOptions} from '../../Widget';

/**
 * FormGroupButtonClickFn
 */
export type FormGroupButtonClickFn = () => void;

/**
 * FormGroupButton options
 */
export type FormGroupButtonOptions = WidgetOptions & {
    click?: FormGroupButtonClickFn;
    icon?: ComponentContent;
};

/**
 * FormGroupButton object
 */
export class FormGroupButton extends Widget {

    /**
     * clickable button element
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _button: JQuery<HTMLSpanElement>;

    /**
     * click function
     * @protected
     * @member {FormGroupButtonClickFn}
     */
    protected _click?: FormGroupButtonClickFn;

    /**
     * Constructor
     * @param {FormGroupButtonOptions} opt
     */
    public constructor(opt?: FormGroupButtonOptions) {
        let options: FormGroupButtonOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div class="input-group"></div>');

        super(options);

        // Bootstrap 5 dropped .input-group-append; the input-group-text is the clickable button.
        this._button = jQuery<HTMLSpanElement>('<span class="input-group-text"></span>').appendTo(this._element);
        this._button.css({
            'cursor': 'pointer'
        });

        this._button.on('click', (): void => {
            if (this._click) {
                this._click();
            }
        });

        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }

        if (options.icon !== undefined) {
            Component.appendContentTo(this.getIconElement(), options.icon);
        }
    }

    /**
     * getButtonElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    public getButtonElement(): JQuery<HTMLSpanElement> {
        return this._button;
    }

    /**
     * getIconElement
     * @returns {JQuery<HTMLSpanElement>}
     */
    public getIconElement(): JQuery<HTMLSpanElement> {
        return this._button;
    }

    /**
     * setOnClickFn
     * @param {FormGroupButtonClickFn} onClick
     */
    public setOnClickFn(onClick: FormGroupButtonClickFn): void {
        this._click = onClick;
    }

}
