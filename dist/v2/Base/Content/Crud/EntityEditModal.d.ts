import { ModalDialog, ModalDialogOptions } from '../../Modal/ModalDialog';
/**
 * EntityEditModal options
 */
export type EntityEditModalOptions = ModalDialogOptions & {
    defaultId?: number;
    closeTitle?: string;
    saveTitle?: string;
    saveShowLoading?: boolean;
};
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
export declare abstract class EntityEditModal<TEntry, TSaveReq> extends ModalDialog {
    /**
     * entity id (0 = new)
     * @protected
     * @member {number}
     */
    protected _id: number;
    /**
     * body card
     * @protected
     * @member {JQuery}
     */
    protected _bodyCard: JQuery;
    /**
     * Constructor
     * @param {EntityEditModalOptions} opt
     */
    constructor(opt?: EntityEditModalOptions);
    /**
     * Return the card body the form fields live in
     * @returns {JQuery}
     */
    getBodyCard(): JQuery;
    /**
     * Return the entity id
     * @returns {number}
     */
    getEntityId(): number;
    /**
     * Set the entity id
     * @param {number} id
     */
    setEntityId(id: number): void;
    /**
     * Load an entry into the form
     * @param {TEntry} entry
     */
    abstract fromEntry(entry: TEntry): void;
    /**
     * Build a save request from the form
     * @returns {TSaveReq}
     */
    abstract toSaveRequest(): TSaveReq;
    /**
     * Reset the form to its empty state
     */
    abstract resetValues(): void;
}
