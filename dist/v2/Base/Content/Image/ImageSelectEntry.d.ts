import { ComponentContent } from '../../Component.js';
import { Widget } from '../../Widget.js';
import { ContextMenu } from '../ContextMenu/ContextMenu.js';
import { ImageSelect } from './ImageSelect.js';
/**
 * Image slot description.
 */
export type ImageSelectEntryDescription = {
    /**
     * Stable slot name (key).
     * @member {string}
     */
    name: string;
    /**
     * Current value (e.g. a file id). Empty/undefined = no image.
     * @member {string}
     */
    value?: string;
    /**
     * Slot caption.
     * @member {ComponentContent}
     */
    description: ComponentContent;
};
/**
 * ImageSelectEntry — a single image slot (`<li>`) inside an {@link ImageSelect}.
 * Empty shows an add-icon and opens the picker on click; filled shows the
 * thumbnail with a context menu (view fullscreen / delete). Generalized from
 * kavula's ImageSelectEntry.
 */
export declare class ImageSelectEntry extends Widget {
    /**
     * owning list
     * @protected
     * @member {ImageSelect}
     */
    protected _parent: ImageSelect;
    /**
     * slot description
     * @protected
     * @member {ImageSelectEntryDescription}
     */
    protected _description: ImageSelectEntryDescription;
    /**
     * image span
     * @protected
     * @member {JQuery}
     */
    protected _imageSpan: JQuery;
    /**
     * info div
     * @protected
     * @member {JQuery}
     */
    protected _infoDiv: JQuery;
    /**
     * context menu
     * @protected
     * @member {ContextMenu}
     */
    protected _contextMenu: ContextMenu;
    /**
     * Constructor
     * @param {ImageSelect} parent
     * @param {ImageSelectEntryDescription} description
     */
    constructor(parent: ImageSelect, description: ImageSelectEntryDescription);
    /**
     * Open the context menu (view / delete) at the pointer.
     * @param {JQuery.ClickEvent} e
     * @protected
     */
    protected _openContextMenu(e: JQuery.ClickEvent): void;
    /**
     * Confirm + perform deletion.
     * @protected
     */
    protected _confirmDelete(): void;
    /**
     * Show the image in a click-to-dismiss fullscreen overlay.
     * @protected
     */
    protected _openFullscreen(): void;
    /**
     * The slot name.
     * @returns {string}
     */
    getName(): string;
    /**
     * Set the slot value (empty = add-icon, else thumbnail).
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * The slot value.
     * @returns {string}
     */
    getValue(): string;
    /**
     * Tear down the slot's context menu.
     */
    destroy(): void;
}
