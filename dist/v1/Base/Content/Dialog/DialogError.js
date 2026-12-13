"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DialogError = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
const ButtonClass_1 = require("../Button/ButtonClass");
const ButtonShowMore_1 = require("../Button/ButtonShowMore");
const DialogInfo_1 = require("./DialogInfo");
const UtilHtml_js_1 = require("../../../../Core/Utils/UtilHtml.js");
/**
 * Error Dialog catch errors to a dialog
 */
class DialogError {
    /**
     * Call code and catch exception and create a Dialog for the user
     * @param {DialogErrorCallFunc} fun
     * @param {DialogErrorParseException} parseError
     */
    static async callTry(fun, parseError) {
        try {
            return await fun();
        }
        catch (e) {
            const parsend = await parseError(e);
            DialogInfo_1.DialogInfo.info('errorDialog', ModalDialog_1.ModalDialogType.large, 'Error', async (modal) => {
                const bcard = modal.getBodyCardElement();
                bcard.empty();
                jQuery('<h3/>')
                    .append('<i class="fas fa-exclamation-triangle text-danger"></i> ')
                    .append(UtilHtml_js_1.UtilHtml.text(parsend.msg))
                    .appendTo(bcard);
                if (parsend.details !== '') {
                    const p = jQuery('<p></p>').appendTo(bcard);
                    const btnMore = new ButtonShowMore_1.ButtonShowMore(p, 'Show more details', jQuery('<pre/>').text(parsend.details));
                    btnMore.show();
                }
            }, (_, modal) => {
                if (parsend.internFunc !== null) {
                    parsend.internFunc();
                }
                modal.hide();
            }, 'Ok', ButtonClass_1.ButtonClass.danger);
            console.error(parsend.msg, e, parsend.details);
        }
        return null;
    }
}
exports.DialogError = DialogError;
