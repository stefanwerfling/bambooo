import {ModalDialogType} from '../../Modal/ModalDialog';
import {ButtonClass} from '../Button/ButtonClass';
import {ButtonShowMore} from '../Button/ButtonShowMore';
import {DialogInfo} from './DialogInfo';
import {UtilHtml} from '../../../../Core/Utils/UtilHtml.js';

/**
 * DialogErrorCallFunc
 * @template T
 */
export type DialogErrorCallFunc<T> = () => Promise<T>;

/**
 * DialogErrorParsed
 */
export type DialogErrorParsed = {
    msg: string;
    details: string;
    internFunc: (() => void)|null;
};

/**
 * DialogErrorParseException
 */
export type DialogErrorParseException = (error: Error|unknown) => Promise<DialogErrorParsed>;

/**
 * Error Dialog — catch errors and present them in a dialog
 */
export class DialogError {

    /**
     * Call code, catch exceptions and create a dialog for the user
     * @param {DialogErrorCallFunc<T>} fun
     * @param {DialogErrorParseException} parseError
     * @returns {Promise<T|null>}
     */
    public static async callTry<T>(fun: DialogErrorCallFunc<T>, parseError: DialogErrorParseException): Promise<T|null> {
        try {
            return await fun();
        } catch (e) {
            const parsed = await parseError(e);

            DialogInfo.info(
                'errorDialog',
                ModalDialogType.large,
                'Error',
                async(modal: DialogInfo): Promise<void> => {
                    const bcard = modal.getBodyCardElement();
                    bcard.empty();

                    jQuery('<h3/>')
                    .append('<i class="fas fa-exclamation-triangle text-danger"></i> ')
                    .append(UtilHtml.text(parsed.msg))
                    .appendTo(bcard);

                    if (parsed.details !== '') {
                        const p = jQuery('<p></p>').appendTo(bcard);

                        new ButtonShowMore({
                            showContent: 'Show more details',
                            hideContent: jQuery('<pre/>').text(parsed.details)
                        }).appendTo(p);
                    }
                },
                (_event, modal: DialogInfo): void => {
                    if (parsed.internFunc !== null) {
                        parsed.internFunc();
                    }

                    modal.hide();
                },
                'Ok',
                ButtonClass.danger
            );

            console.error(parsed.msg, e, parsed.details);
        }

        return null;
    }

}
