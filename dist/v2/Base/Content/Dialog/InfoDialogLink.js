"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfoDialogLink = void 0;
const ButtonClass_js_1 = require("../Button/ButtonClass.js");
const ModalDialog_js_1 = require("../../Modal/ModalDialog.js");
const Tooltip_js_1 = require("../Tooltip/Tooltip.js");
const DialogInfo_js_1 = require("./DialogInfo.js");
/**
 * InfoDialogLink — turn any element into a clickable "info" trigger that opens a
 * {@link DialogInfo} with a title + (lazily built) content, plus an optional
 * hover tooltip and pointer cursor. Generalized from mwpa's UtilOttLink.
 */
class InfoDialogLink {
    /**
     * counter for auto-generated modal ids
     * @protected
     * @member {number}
     */
    static _counter = 0;
    /**
     * Attach an info-dialog trigger to an element.
     * @param {JQuery} element
     * @param {InfoDialogLinkOptions} options
     */
    static attach(element, options) {
        const id = options.id ?? `infoDialogLink${++InfoDialogLink._counter}`;
        const type = options.type ?? ModalDialog_js_1.ModalDialogType.large;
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
            Tooltip_js_1.Tooltip.init();
        }
        element.on('click', () => {
            const content = typeof options.content === 'function' ? options.content() : options.content;
            DialogInfo_js_1.DialogInfo.info(id, type, options.title, content, (_event, dialog) => {
                dialog.hide();
            }, options.buttonOkTitle, options.buttonType ?? ButtonClass_js_1.ButtonClass.primary);
        });
    }
}
exports.InfoDialogLink = InfoDialogLink;
