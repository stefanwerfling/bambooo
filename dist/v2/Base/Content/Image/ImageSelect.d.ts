import { Widget, WidgetOptions } from '../../Widget.js';
import { ImageSelectEntry, ImageSelectEntryDescription } from './ImageSelectEntry.js';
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
export type ImageSelectUploadFinishFn = (entry: ImageSelectEntry, value: string) => Promise<void> | void;
/**
 * Called when the user deletes a slot's image (before it is cleared).
 */
export type ImageSelectDeleteFn = (entry: ImageSelectEntry) => Promise<void> | void;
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
export declare class ImageSelect extends Widget {
    /**
     * default labels
     */
    static DEFAULT_LABELS: ImageSelectLabels;
    /**
     * slot entries
     * @protected
     * @member {ImageSelectEntry[]}
     */
    protected _list: ImageSelectEntry[];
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
    protected _onUploadFinish: ImageSelectUploadFinishFn | null;
    /**
     * delete handler
     * @protected
     * @member {ImageSelectDeleteFn|null}
     */
    protected _onDelete: ImageSelectDeleteFn | null;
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
    constructor(opt: ImageSelectOptions);
    /**
     * Add an image slot.
     * @param {ImageSelectEntryDescription} entry
     * @returns {ImageSelectEntry}
     */
    addImageEntry(entry: ImageSelectEntryDescription): ImageSelectEntry;
    /**
     * The image URL builder.
     * @returns {ImageSelectImageUrlFn}
     */
    getImageUrl(): ImageSelectImageUrlFn;
    /**
     * The labels.
     * @returns {ImageSelectLabels}
     */
    getLabels(): ImageSelectLabels;
    /**
     * Run the picker for an empty slot and apply the chosen value.
     * @param {ImageSelectEntry} entry
     */
    requestImage(entry: ImageSelectEntry): void;
    /**
     * The delete handler.
     * @returns {ImageSelectDeleteFn|null}
     */
    getOnDelete(): ImageSelectDeleteFn | null;
    /**
     * Set a slot's value by name.
     * @param {string} key
     * @param {string} value
     */
    setValue(key: string, value: string): void;
    /**
     * Return a slot's value by name (or null when unknown).
     * @param {string} key
     * @returns {string|null}
     */
    getValue(key: string): string | null;
    /**
     * Number of slots.
     * @returns {number}
     */
    countImageEntrys(): number;
    /**
     * Number of slots that have a value set.
     * @returns {number}
     */
    countSetImageEntrys(): number;
    /**
     * Tear down all entries.
     */
    destroy(): void;
    /**
     * Set the delete handler.
     * @param {ImageSelectDeleteFn|null} fn
     */
    setOnDelete(fn: ImageSelectDeleteFn | null): void;
    /**
     * Set the upload-finish handler.
     * @param {ImageSelectUploadFinishFn|null} fn
     */
    setOnUploadFinish(fn: ImageSelectUploadFinishFn | null): void;
}
