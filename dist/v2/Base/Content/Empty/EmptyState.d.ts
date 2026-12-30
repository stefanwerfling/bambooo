import { ButtonDefault } from '../Button/ButtonDefault';
import { Widget, WidgetOptions } from '../../Widget';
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
export declare class EmptyState extends Widget {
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
    protected _button: ButtonDefault | null;
    /**
     * Constructor
     * @param {EmptyStateOptions} opt
     */
    constructor(opt?: EmptyStateOptions);
    /**
     * Set the icon classes ('' hides the icon)
     * @param {string} icon
     */
    setIcon(icon: string): void;
    /**
     * Set the title
     * @param {string} title
     */
    setTitle(title: string): void;
    /**
     * Set the text
     * @param {string} text
     */
    setText(text: string): void;
    /**
     * Set the action (null removes it)
     * @param {string} title
     * @param {EmptyStateActionFn|null} action
     */
    setAction(title: string, action: EmptyStateActionFn | null): void;
}
