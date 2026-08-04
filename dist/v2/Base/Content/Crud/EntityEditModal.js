"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityEditModal = void 0;
const ModalDialog_1 = require("../../Modal/ModalDialog");
/**
 * EntityEditModal — a reusable base for entity edit dialogs.
 *
 * Subclasses build their form fields into the card body (getBodyCard()) after
 * calling super(), and implement fromEntry/toSaveRequest/resetValues. The base
 * provides the card body, the id, and the footer close/save buttons.
 *
 * @template TEntry the entry type loaded into the form
 * @template TSaveReq the save-request type produced from the form
 */
class EntityEditModal extends ModalDialog_1.ModalDialog {
    /**
     * entity id (0 = new)
     * @protected
     * @member {number}
     */
    _id = 0;
    /**
     * body card
     * @protected
     * @member {JQuery}
     */
    _bodyCard;
    /**
     * Constructor
     * @param {EntityEditModalOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        super(options);
        this._id = options.defaultId ?? 0;
        this._bodyCard = jQuery('<div class="card-body"/>').appendTo(this._body);
        this.addButtonClose(options.closeTitle ?? 'Close');
        this.addButtonSave(options.saveTitle ?? 'Save', options.saveShowLoading ?? true);
    }
    /**
     * Return the card body the form fields live in
     * @returns {JQuery}
     */
    getBodyCard() {
        return this._bodyCard;
    }
    /**
     * Return the entity id
     * @returns {number}
     */
    getEntityId() {
        return this._id;
    }
    /**
     * Set the entity id
     * @param {number} id
     */
    setEntityId(id) {
        this._id = id;
    }
}
exports.EntityEditModal = EntityEditModal;
