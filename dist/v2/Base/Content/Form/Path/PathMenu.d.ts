import { PathItem, PathTexts } from './PathItem';
/**
 * Called with the picked item
 */
export type PathMenuPickFn = (item: PathItem) => void;
/**
 * PathMenu options
 */
export type PathMenuOptions = {
    items?: PathItem[];
    texts?: PathTexts;
    /**
     * own search field at the top (when the menu is not filtered by an input of the host)
     */
    search?: boolean;
    onPick?: PathMenuPickFn;
    /**
     * called after the menu closed by itself (Escape in its search field, outside click)
     */
    onClose?: () => void;
};
/**
 * PathMenu - dropdown of path items as an indented tree (type icon, path, label, source, "not always set"), filtered
 * by text, keyboard navigation (up / down / enter / escape). Used by PathPicker, PathListInput and TemplateInput;
 * the host places it (absolute, below its control).
 */
export declare class PathMenu {
    /**
     * icons per type (Font Awesome)
     */
    /**
     * Types whose inner paths are free (not listed one by one)
     * @member {string[]}
     */
    static readonly OPEN_TYPES: string[];
    static readonly ICONS: Readonly<Record<string, string>>;
    /**
     * style element id
     */
    static readonly STYLE_ID = "bambooo-path-style";
    /**
     * root element
     * @protected
     * @member {JQuery}
     */
    protected _element: JQuery;
    /**
     * list element
     * @protected
     * @member {JQuery}
     */
    protected _list: JQuery;
    /**
     * search field (null: filtered by the host)
     * @protected
     * @member {JQuery|null}
     */
    protected _search: JQuery | null;
    /**
     * items
     * @protected
     * @member {PathItem[]}
     */
    protected _items: PathItem[];
    /**
     * shown items
     * @protected
     * @member {PathItem[]}
     */
    protected _shown: PathItem[];
    /**
     * active row
     * @protected
     * @member {number}
     */
    protected _active: number;
    /**
     * current filter
     * @protected
     * @member {string}
     */
    protected _filter: string;
    /**
     * options
     * @protected
     * @member {PathMenuOptions}
     */
    protected _options: PathMenuOptions;
    /**
     * outside click handler while open
     * @protected
     */
    protected _outside: ((e: MouseEvent) => void) | null;
    /**
     * Constructor
     * @param {PathMenuOptions} options
     */
    constructor(options?: PathMenuOptions);
    /**
     * Element
     * @returns {JQuery}
     */
    getElement(): JQuery;
    /**
     * Set the items
     * @param {PathItem[]} items
     */
    setItems(items: PathItem[]): void;
    /**
     * Items
     * @returns {PathItem[]}
     */
    getItems(): PathItem[];
    /**
     * Item of a path
     * @param {string} path
     * @returns {PathItem|undefined}
     */
    find(path: string): PathItem | undefined;
    /**
     * The nearest item a path lies inside of, when that item has no known children structure (type object, array,
     * unknown or without type): e.g. `body.status` inside `body` (a free request body)
     * @param {string} path
     * @returns {PathItem|undefined}
     */
    container(path: string): PathItem | undefined;
    /**
     * Filter the rows (path, label, description, sample)
     * @param {string} text
     */
    filter(text: string): void;
    /**
     * Open (and focus the own search field)
     */
    open(): void;
    /**
     * Close
     */
    close(): void;
    /**
     * Open
     * @returns {boolean}
     */
    isOpen(): boolean;
    /**
     * Keyboard: ArrowDown / ArrowUp move, Enter picks, Escape closes (true: the key was used)
     * @param {string} key
     * @returns {boolean}
     */
    key(key: string): boolean;
    /**
     * Name of a type for people
     * @param {string} type
     * @returns {string}
     */
    typeLabel(type: string): string;
    /**
     * Pick an item
     * @param {PathItem} item
     * @protected
     */
    protected _pick(item: PathItem): void;
    /**
     * Mark the active row
     * @param {number} index
     * @param {boolean} scroll scroll it into view (keyboard)
     * @protected
     */
    protected _setActive(index: number, scroll?: boolean): void;
    /**
     * Render the rows
     * @protected
     */
    protected _render(): void;
    /**
     * One row
     * @param {PathItem} item
     * @param {number} index
     * @param {boolean} tree indent children
     * @returns {JQuery}
     * @protected
     */
    protected _row(item: PathItem, index: number, tree: boolean): JQuery;
    /**
     * CSS of the path widgets (once per document)
     */
    static installStyle(): void;
}
