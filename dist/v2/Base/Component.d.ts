export type ComponentChildrenFunc = () => (Component | JQuery | string)[];
/**
 * Content that can be appended into a component slot (single value or list).
 * A string is appended as HTML: pass data (names, labels, messages from users or a server) as text, i.e.
 * UtilHtml.text(value) (also exported as UtilHtml2) or UtilHtml.escape(value), never as a plain string.
 */
export type ComponentContent = Component | JQuery | string;
/**
 * Component options
 */
export type ComponentOptions = {
    element?: JQuery;
    emptyElement?: boolean;
    children?: (Component | JQuery | string | ComponentChildrenFunc)[];
};
/**
 * Component object
 */
export declare class Component {
    /**
     * @member {JQuery<HTMLElement>}
     * @protected
     */
    protected _element: JQuery;
    /**
     * children list
     * @protected
     */
    protected _children: Component[];
    /**
     * Component constructor
     * @param {ComponentOptions} opt
     */
    constructor(opt?: ComponentOptions);
    /**
     * Return the element from the component
     * @returns {JQuery<HTMLElement>}
     */
    getElement(): JQuery;
    /**
     * Return all children (components)
     * @returns {Component[]}
     */
    getChildren(): Component[];
    /**
     * appendTo
     * @param {Component|string} telement
     */
    appendTo(telement: Component | JQuery | string): void;
    /**
     * append
     * @param {Component|string} telement
     */
    append(telement: Component | JQuery | string): void;
    /**
     * addClass
     * @param {string} aclass
     */
    addClass(aclass: string): void;
    /**
     * Remove all elements from element
     */
    empty(): void;
    /**
     * Is an element empty?
     * @param {JQuery<HTMLElement>} element
     * @returns {boolean}
     */
    static isEmpty(element: JQuery | Component): boolean;
    /**
     * Append content (a single Component/JQuery/string or a list of them) into a target element.
     * Used by composite widgets to fill typed constructor slots (header, body, ...).
     * @param {JQuery} target
     * @param {ComponentContent|ComponentContent[]} content
     */
    static appendContentTo(target: JQuery, content: ComponentContent | ComponentContent[]): void;
}
