"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageSelect = void 0;
const Widget_js_1 = require("../../Widget.js");
const ImageSelectEntry_js_1 = require("./ImageSelectEntry.js");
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
class ImageSelect extends Widget_js_1.Widget {
    /**
     * default labels
     */
    static DEFAULT_LABELS = {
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
    _list = [];
    /**
     * image URL builder
     * @protected
     * @member {ImageSelectImageUrlFn}
     */
    _imageUrl;
    /**
     * request handler
     * @protected
     * @member {ImageSelectRequestFn}
     */
    _onRequestImage;
    /**
     * upload-finish handler
     * @protected
     * @member {ImageSelectUploadFinishFn|null}
     */
    _onUploadFinish = null;
    /**
     * delete handler
     * @protected
     * @member {ImageSelectDeleteFn|null}
     */
    _onDelete = null;
    /**
     * labels
     * @protected
     * @member {ImageSelectLabels}
     */
    _labels;
    /**
     * Constructor
     * @param {ImageSelectOptions} opt
     */
    constructor(opt) {
        const options = opt;
        options.element = jQuery('<ul class="d-flex flex-wrap align-items-start"></ul>');
        super(options);
        this._element.css({
            'padding-left': '0',
            'list-style': 'none'
        });
        this._imageUrl = options.imageUrl;
        this._onRequestImage = options.onRequestImage;
        this._labels = { ...ImageSelect.DEFAULT_LABELS, ...(options.labels ?? {}) };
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
    addImageEntry(entry) {
        const item = new ImageSelectEntry_js_1.ImageSelectEntry(this, entry);
        item.appendTo(this._element);
        this._list.push(item);
        return item;
    }
    /**
     * The image URL builder.
     * @returns {ImageSelectImageUrlFn}
     */
    getImageUrl() {
        return this._imageUrl;
    }
    /**
     * The labels.
     * @returns {ImageSelectLabels}
     */
    getLabels() {
        return this._labels;
    }
    /**
     * Run the picker for an empty slot and apply the chosen value.
     * @param {ImageSelectEntry} entry
     */
    requestImage(entry) {
        this._onRequestImage(entry, (value) => {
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
    getOnDelete() {
        return this._onDelete;
    }
    /**
     * Set a slot's value by name.
     * @param {string} key
     * @param {string} value
     */
    setValue(key, value) {
        const index = this._list.findIndex((v) => v.getName() === key);
        if (index > -1) {
            this._list[index].setValue(value);
        }
    }
    /**
     * Return a slot's value by name (or null when unknown).
     * @param {string} key
     * @returns {string|null}
     */
    getValue(key) {
        const index = this._list.findIndex((v) => v.getName() === key);
        if (index > -1) {
            return this._list[index].getValue();
        }
        return null;
    }
    /**
     * Number of slots.
     * @returns {number}
     */
    countImageEntrys() {
        return this._list.length;
    }
    /**
     * Number of slots that have a value set.
     * @returns {number}
     */
    countSetImageEntrys() {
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
    destroy() {
        for (const entry of this._list) {
            entry.destroy();
        }
    }
    /**
     * Set the delete handler.
     * @param {ImageSelectDeleteFn|null} fn
     */
    setOnDelete(fn) {
        this._onDelete = fn;
    }
    /**
     * Set the upload-finish handler.
     * @param {ImageSelectUploadFinishFn|null} fn
     */
    setOnUploadFinish(fn) {
        this._onUploadFinish = fn;
    }
}
exports.ImageSelect = ImageSelect;
