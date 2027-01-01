import { Widget, WidgetOptions } from '../../../Widget';
import { PathItem, PathTexts } from './PathItem';
import { PathMenu } from './PathMenu';
/**
 * Called after the value changed
 */
export type PathPickerChangeFn = (value: string) => void;
/**
 * PathPicker options
 */
export type PathPickerOptions = WidgetOptions & {
    value?: string;
    items?: PathItem[];
    placeholder?: string;
    readOnly?: boolean;
    /**
     * new paths are fine (a target that gets created): an unknown value is shown as new, not as a warning
     */
    allowNew?: boolean;
    texts?: PathTexts & {
        /**
         * info under an unknown value with allowNew, default 'New value'
         */
        newValue?: string;
        /**
         * info under an unknown value, default 'Not known here - check the path.'
         */
        unknown?: string;
        /**
         * title of the list button, default 'Choose a value'
         */
        choose?: string;
        /**
         * info under a path inside a free value (%s: its label or path), default 'Inside %s'
         */
        inside?: string;
    };
};
/**
 * PathPicker - text input for a path with a dropdown of the known paths (filtered while typing, keyboard), the
 * picked item shown below (label, type, source); free text stays possible, an unknown path is marked.
 */
export declare class PathPicker extends Widget {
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
     * info line
     * @protected
     * @member {JQuery}
     */
    protected _info: JQuery;
    /**
     * texts
     * @protected
     * @member {PathPickerOptions['texts']}
     */
    protected _texts: PathPickerOptions['texts'];
    /**
     * new paths are fine
     * @protected
     * @member {boolean}
     */
    protected _allowNew: boolean;
    /**
     * change callback
     * @protected
     * @member {PathPickerChangeFn|null}
     */
    protected _onChange: PathPickerChangeFn | null;
    /**
     * Constructor
     * @param {PathPickerOptions} opt
     */
    constructor(opt?: PathPickerOptions);
    /**
     * Value (trimmed)
     * @returns {string}
     */
    getValue(): string;
    /**
     * Set the value
     * @param {string} value
     */
    setValue(value: string): void;
    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    setItems(items: PathItem[]): void;
    /**
     * Set the change callback
     * @param {PathPickerChangeFn|null} fn
     */
    setChangeFn(fn: PathPickerChangeFn | null): void;
    /**
     * Info line: the picked item or "unknown"
     * @protected
     */
    protected _showInfo(): void;
}
