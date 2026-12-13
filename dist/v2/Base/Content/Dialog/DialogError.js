"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DialogError = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
const ButtonClass_1 = require("../Button/ButtonClass");
const ButtonShowMore_1 = require("../Button/ButtonShowMore");
const DialogInfo_1 = require("./DialogInfo");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * Error Dialog — catch errors and present them in a dialog
 */
class DialogError {
    /**
     * Call code, catch exceptions and create a dialog for the user
     * @param {DialogErrorCallFunc<T>} fun
     * @param {DialogErrorParseException} parseError
     * @returns {Promise<T|null>}
     */
    static async callTry(fun, parseError) {
        try {
            return await fun();
        }
        catch (e) {
            const parsed = await parseError(e);
            DialogInfo_1.DialogInfo.info('errorDialog', ModalDialog_1.ModalDialogType.large, 'Error', async (modal) => {
                const bcard = modal.getBodyCardElement();
                bcard.empty();
                jQuery('<h3/>')
                    .append('<i class="fas fa-exclamation-triangle text-danger"></i> ')
                    .append(UtilHtml_js_1.UtilHtml.text(parsed.msg))
                    .appendTo(bcard);
                if (parsed.details !== '') {
                    const p = jQuery('<p></p>').appendTo(bcard);
                    new ButtonShowMore_1.ButtonShowMore({
                        showContent: 'Show more details',
                        hideContent: jQuery('<pre/>').text(parsed.details)
                    }).appendTo(p);
                }
            }, (_event, modal) => {
                if (parsed.internFunc !== null) {
                    parsed.internFunc();
                }
                modal.hide();
            }, 'Ok', ButtonClass_1.ButtonClass.danger);
            console.error(parsed.msg, e, parsed.details);
        }
        return null;
    }
}
exports.DialogError = DialogError;
