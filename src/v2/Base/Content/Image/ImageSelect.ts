import {ComponentContent} from '../../Component.js';
import {Widget, WidgetOptions} from '../../Widget.js';
import {ImageSelectEntry, ImageSelectEntryDescription} from './ImageSelectEntry.js';

/**
 * Builds the image URL for a stored value.
 */
export type ImageSelectImageUrlFn = (value: string) => string;

/**
 * Called when an empty slot is clicked: open a picker and call `accept(value)`
 * with the chosen value (e.g. from an {@link ImageDialog}).
 */
export type ImageSelectRequestFn = (entry: ImageSelectEntry, accept: (value: string) => void) => void;

/**
 * Called after a slot receives a value through the picker.
 */
export type ImageSelectUploadFinishFn = (entry: ImageSelectEntry, value: string) => Promise<void>|void;

/**
 * Called when the user deletes a slot's image (before it is cleared).
 */
export type ImageSelectDeleteFn = (entry: ImageSelectEntry) => Promise<void>|void;

/**
 * Localizable labels for the entries.
 */
export type ImageSelectLabels = {
    viewLabel: string;
    deleteLabel: string;
    deleteTitle: string;
    deleteConfirm: string;
    deleteButton: string;
    loadError: string;
};

/**
 * ImageSelect options
 */
export type ImageSelectOptions = WidgetOptions & {

    /**
     * The image slots.
     * @member {ImageSelectEntryDescription[]}
     */
    entries?: ImageSelectEntryDescription[];

    /**
     * Builds the image URL from a slot's value. Required.
     * @member {ImageSelectImageUrlFn}
     */
    imageUrl: ImageSelectImageUrlFn;

    /**
     * Opens a picker for an empty slot and yields the chosen value. Required.
     * @member {ImageSelectRequestFn}
     */
    onRequestImage: ImageSelectRequestFn;

    /**
     * Called after a slot receives a value.
     * @member {ImageSelectUploadFinishFn}
     */
    onUploadFinish?: ImageSelectUploadFinishFn;

    /**
     * Called when a slot's image is deleted.
     * @member {ImageSelectDeleteFn}
     */
    onDelete?: ImageSelectDeleteFn;

    /**
     * Label overrides.
     * @member {Partial<ImageSelectLabels>}
     */
    labels?: Partial<ImageSelectLabels>;
};

/**
 * ImageSelect — a wrapping grid of named image slots. An empty slot shows an
 * add-icon and opens a picker on click (via {@link ImageSelectRequestFn}); a
 * filled slot shows the thumbnail with a right-click/click context menu to view
 * fullscreen or delete.
 *
 * Domain-free: the image URL, the picker and the delete action are all supplied
 * by the caller, so it works with any file backend. Generalized from kavula's
 * ImageSelect (which was bound to its file-link schema + endpoints).
 */
export class ImageSelect extends Widget {

    /**
     * default labels
     */
    public static DEFAULT_LABELS: ImageSelectLabels = {
        viewLabel: 'View image',
        deleteLabel: 'Delete image',
        deleteTitle: 'Delete image',
        deleteConfirm: 'Are you sure you want to delete the image?',
        deleteButton: 'Delete',
        loadError: 'Failed to load image'
    };

    /**
     * slot entries
     * @protected
     * @member {ImageSelectEntry[]}
     */
    protected _list: ImageSelectEntry[] = [];

    /**
     * image URL builder
     * @protected
     * @member {ImageSelectImageUrlFn}
     */
    protected _imageUrl: ImageSelectImageUrlFn;

    /**
     * request handler
     * @protected
     * @member {ImageSelectRequestFn}
     */
    protected _onRequestImage: ImageSelectRequestFn;

    /**
     * upload-finish handler
     * @protected
     * @member {ImageSelectUploadFinishFn|null}
     */
    protected _onUploadFinish: ImageSelectUploadFinishFn|null = null;

    /**
     * delete handler
     * @protected
     * @member {ImageSelectDeleteFn|null}
     */
    protected _onDelete: ImageSelectDeleteFn|null = null;

    /**
     * labels
     * @protected
     * @member {ImageSelectLabels}
     */
    protected _labels: ImageSelectLabels;

    /**
     * Constructor
     * @param {ImageSelectOptions} opt
     */
    public constructor(opt: ImageSelectOptions) {
        const options: ImageSelectOptions = opt;

        options.element = jQuery<HTMLUListElement>('<ul class="d-flex flex-wrap align-items-start"></ul>');

        super(options);

        this._element.css({
            'padding-left': '0',
            'list-style': 'none'
        });

        this._imageUrl = options.imageUrl;
        this._onRequestImage = options.onRequestImage;
        this._labels = {...ImageSelect.DEFAULT_LABELS, ...(options.labels ?? {})};

        if (options.onUploadFinish !== undefined) {
            this._onUploadFinish = options.onUploadFinish;
        }

        if (options.onDelete !== undefined) {
            this._onDelete = options.onDelete;
        }

        if (options.entries !== undefined) {
            for (const entry of options.entries) {
                this.addImageEntry(entry);
            }
        }
    }

    /**
     * Add an image slot.
     * @param {ImageSelectEntryDescription} entry
     * @returns {ImageSelectEntry}
     */
    public addImageEntry(entry: ImageSelectEntryDescription): ImageSelectEntry {
        const item = new ImageSelectEntry(this, entry);
        item.appendTo(this._element);
        this._list.push(item);
        return item;
    }

    /**
     * The image URL builder.
     * @returns {ImageSelectImageUrlFn}
     */
    public getImageUrl(): ImageSelectImageUrlFn {
        return this._imageUrl;
    }

    /**
     * The labels.
     * @returns {ImageSelectLabels}
     */
    public getLabels(): ImageSelectLabels {
        return this._labels;
    }

    /**
     * Run the picker for an empty slot and apply the chosen value.
     * @param {ImageSelectEntry} entry
     */
    public requestImage(entry: ImageSelectEntry): void {
        this._onRequestImage(entry, (value): void => {
            entry.setValue(value);

            if (this._onUploadFinish !== null) {
                void this._onUploadFinish(entry, value);
            }
        });
    }

    /**
     * The delete handler.
     * @returns {ImageSelectDeleteFn|null}
     */
    public getOnDelete(): ImageSelectDeleteFn|null {
        return this._onDelete;
    }

    /**
     * Set a slot's value by name.
     * @param {string} key
     * @param {string} value
     */
    public setValue(key: string, value: string): void {
        const index = this._list.findIndex((v): boolean => v.getName() === key);

        if (index > -1) {
            this._list[index].setValue(value);
        }
    }

    /**
     * Return a slot's value by name (or null when unknown).
     * @param {string} key
     * @returns {string|null}
     */
    public getValue(key: string): string|null {
        const index = this._list.findIndex((v): boolean => v.getName() === key);

        if (index > -1) {
            return this._list[index].getValue();
        }

        return null;
    }

    /**
     * Number of slots.
     * @returns {number}
     */
    public countImageEntrys(): number {
        return this._list.length;
    }

    /**
     * Number of slots that have a value set.
     * @returns {number}
     */
    public countSetImageEntrys(): number {
        let count = 0;

        for (const entry of this._list) {
            if (entry.getValue() !== '') {
                count++;
            }
        }

        return count;
    }

    /**
     * Tear down all entries.
     */
    public destroy(): void {
        for (const entry of this._list) {
            entry.destroy();
        }
    }

    /**
     * Set the delete handler.
     * @param {ImageSelectDeleteFn|null} fn
     */
    public setOnDelete(fn: ImageSelectDeleteFn|null): void {
        this._onDelete = fn;
    }

    /**
     * Set the upload-finish handler.
     * @param {ImageSelectUploadFinishFn|null} fn
     */
    public setOnUploadFinish(fn: ImageSelectUploadFinishFn|null): void {
        this._onUploadFinish = fn;
    }

}
