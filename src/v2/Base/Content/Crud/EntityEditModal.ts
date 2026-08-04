import {ModalDialog, ModalDialogOptions} from '../../Modal/ModalDialog';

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
export abstract class EntityEditModal<TEntry, TSaveReq> extends ModalDialog {

    /**
     * entity id (0 = new)
     * @protected
     * @member {number}
     */
    protected _id: number = 0;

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
    public constructor(opt?: EntityEditModalOptions) {
        let options: EntityEditModalOptions = {};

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
    public getBodyCard(): JQuery {
        return this._bodyCard;
    }

    /**
     * Return the entity id
     * @returns {number}
     */
    public getEntityId(): number {
        return this._id;
    }

    /**
     * Set the entity id
     * @param {number} id
     */
    public setEntityId(id: number): void {
        this._id = id;
    }

    /**
     * Load an entry into the form
     * @param {TEntry} entry
     */
    public abstract fromEntry(entry: TEntry): void;

    /**
     * Build a save request from the form
     * @returns {TSaveReq}
     */
    public abstract toSaveRequest(): TSaveReq;

    /**
     * Reset the form to its empty state
     */
    public abstract override resetValues(): void;

}
