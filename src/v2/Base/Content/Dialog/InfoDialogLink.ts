import {ButtonClass} from '../Button/ButtonClass.js';
import {ModalDialogType} from '../../Modal/ModalDialog.js';
import {Tooltip} from '../Tooltip/Tooltip.js';
import {DialogInfo} from './DialogInfo.js';

/**
 * Dialog body content — a string/JQuery, or a thunk that builds one lazily on
 * each click (mirrors the mwpa pattern of only allocating heavy HTML/iframes
 * when the element is actually clicked).
 */
export type InfoDialogContent = string|JQuery|(() => string|JQuery);

/**
 * InfoDialogLink options
 */
export type InfoDialogLinkOptions = {

    /**
     * Dialog title.
     * @member {string}
     */
    title: string;

    /**
     * Dialog body content (or a thunk building it).
     * @member {InfoDialogContent}
     */
    content: InfoDialogContent;

    /**
     * Modal id. Defaults to an auto-generated unique id.
     * @member {string}
     */
    id?: string;

    /**
     * Modal size. Default: `ModalDialogType.large`.
     * @member {ModalDialogType}
     */
    type?: ModalDialogType;

    /**
     * Hover hint. When set, a Bootstrap tooltip is wired on the element.
     * @member {string}
     */
    hint?: string;

    /**
     * Set `cursor: pointer` on the element. Default: true.
     * @member {boolean}
     */
    cursor?: boolean;

    /**
     * Title of the OK button.
     * @member {string}
     */
    buttonOkTitle?: string;

    /**
     * OK button class. Default: `ButtonClass.primary`.
     * @member {ButtonClass}
     */
    buttonType?: ButtonClass;
};

/**
 * InfoDialogLink — turn any element into a clickable "info" trigger that opens a
 * {@link DialogInfo} with a title + (lazily built) content, plus an optional
 * hover tooltip and pointer cursor. Generalized from mwpa's UtilOttLink.
 */
export class InfoDialogLink {

    /**
     * counter for auto-generated modal ids
     * @protected
     * @member {number}
     */
    protected static _counter: number = 0;

    /**
     * Attach an info-dialog trigger to an element.
     * @param {JQuery} element
     * @param {InfoDialogLinkOptions} options
     */
    public static attach(element: JQuery, options: InfoDialogLinkOptions): void {
        const id = options.id ?? `infoDialogLink${++InfoDialogLink._counter}`;
        const type = options.type ?? ModalDialogType.large;

        if (options.cursor !== false) {
            element.css({
                cursor: 'pointer'
            });
        }

        if (options.hint !== undefined) {
            element.attr('data-bs-toggle', 'tooltip');
            element.attr('data-bs-html', 'true');
            element.attr('title', options.hint);
            element.attr('data-bs-title', options.hint);

            Tooltip.init();
        }

        element.on('click', (): void => {
            const content = typeof options.content === 'function' ? options.content() : options.content;

            DialogInfo.info(
                id,
                type,
                options.title,
                content,
                (_event, dialog): void => {
                    dialog.hide();
                },
                options.buttonOkTitle,
                options.buttonType ?? ButtonClass.primary
            );
        });
    }

}
