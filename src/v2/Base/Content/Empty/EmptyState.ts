import {ButtonClass} from '../Button/ButtonClass';
import {ButtonDefault} from '../Button/ButtonDefault';
import {Widget, WidgetOptions} from '../../Widget';
import {Lang} from '../../../Lang/Lang';

/**
 * EmptyState action callback
 */
export type EmptyStateActionFn = () => void;

/**
 * EmptyState options
 */
export type EmptyStateOptions = WidgetOptions & {

    /**
     * icon classes, e.g. 'fas fa-inbox'
     */
    icon?: string;
    title?: string;
    text?: string;
    actionTitle?: string;
    action?: EmptyStateActionFn;
};

/**
 * EmptyState - centered icon, title, text and an optional action for empty lists (all texts are plain text)
 */
export class EmptyState extends Widget {

    /**
     * icon
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    protected _icon: JQuery<HTMLElement>;

    /**
     * title
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _title: JQuery<HTMLDivElement>;

    /**
     * text
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _text: JQuery<HTMLDivElement>;

    /**
     * action button
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _button: ButtonDefault|null = null;

    /**
     * Constructor
     * @param {EmptyStateOptions} opt
     */
    public constructor(opt?: EmptyStateOptions) {
        let options: EmptyStateOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-empty-state', 'text-center', 'text-body-secondary', 'py-5'].concat(options.class);

        super(options);

        this._icon = jQuery<HTMLElement>('<i aria-hidden="true"/>').appendTo(jQuery('<div class="mb-3"/>').appendTo(this._element));
        this._title = jQuery<HTMLDivElement>('<div class="fs-5 fw-semibold mb-1"/>').appendTo(this._element);
        this._text = jQuery<HTMLDivElement>('<div class="mb-3"/>').appendTo(this._element);

        this.setIcon(options.icon ?? 'fas fa-inbox');
        this.setTitle(options.title ?? '');
        this.setText(options.text ?? '');

        if (options.action !== undefined) {
            this.setAction(options.actionTitle ?? Lang.t('Create'), options.action);
        }
    }

    /**
     * Set the icon classes ('' hides the icon)
     * @param {string} icon
     */
    public setIcon(icon: string): void {
        this._icon.attr('class', `${icon} fa-3x`).parent().toggle(icon !== '');
    }

    /**
     * Set the title
     * @param {string} title
     */
    public setTitle(title: string): void {
        this._title.text(title).toggle(title !== '');
    }

    /**
     * Set the text
     * @param {string} text
     */
    public setText(text: string): void {
        this._text.text(text).toggle(text !== '');
    }

    /**
     * Set the action (null removes it)
     * @param {string} title
     * @param {EmptyStateActionFn|null} action
     */
    public setAction(title: string, action: EmptyStateActionFn|null): void {
        this._button?.getElement().remove();
        this._button = null;

        if (action === null) {
            return;
        }

        this._button = new ButtonDefault({title: title, btnClass: ButtonClass.primary, shape: ''});
        this._button.setOnClickFn(action);
        this._button.appendTo(this._element);
    }

}
