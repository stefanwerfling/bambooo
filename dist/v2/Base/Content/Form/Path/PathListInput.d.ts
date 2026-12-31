import { Widget, WidgetOptions } from '../../../Widget';
import { PathItem, PathTexts } from './PathItem';
import { PathMenu } from './PathMenu';
/**
 * PathListInput options
 */
export type PathListInputOptions = WidgetOptions & {
    value?: string[];
    items?: PathItem[];
    readOnly?: boolean;
    texts?: PathTexts & {
        /**
         * input placeholder, default 'Add a value…'
         */
        add?: string;
        /**
         * title of the remove button, default 'Remove'
         */
        remove?: string;
    };
};
/**
 * PathListInput - a list of paths as removable tags; new ones are typed (Enter) or picked from the known paths.
 */
export declare class PathListInput extends Widget {
    /**
     * paths
     * @protected
     * @member {string[]}
     */
    protected _value: string[];
    /**
     * tags
     * @protected
     * @member {JQuery}
     */
    protected _tags: JQuery;
    /**
     * input
     * @protected
     * @member {JQuery}
     */
    protected _input: JQuery;
    /**
     * menu
     * @protected
     * @member {PathMenu}
     */
    protected _menu: PathMenu;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;
    /**
     * texts
     * @protected
     * @member {PathListInputOptions['texts']}
     */
    protected _texts: PathListInputOptions['texts'];
    /**
     * Constructor
     * @param {PathListInputOptions} opt
     */
    constructor(opt?: PathListInputOptions);
    /**
     * Paths
     * @returns {string[]}
     */
    getValue(): string[];
    /**
     * Set the paths
     * @param {string[]} value
     */
    setValue(value: string[]): void;
    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    setItems(items: PathItem[]): void;
    /**
     * Add a path
     * @param {string} path
     * @protected
     */
    protected _add(path: string): void;
    /**
     * Render the tags
     * @protected
     */
    protected _renderTags(): void;
}
