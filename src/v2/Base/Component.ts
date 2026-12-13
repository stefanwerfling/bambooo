
export type ComponentChildrenFunc = () => (Component|JQuery|string)[];

/**
 * Content that can be appended into a component slot (single value or list).
 * A string is appended as HTML: pass data (names, labels, messages from users or a server) as text, i.e.
 * UtilHtml.text(value) (also exported as UtilHtml2) or UtilHtml.escape(value), never as a plain string.
 */
export type ComponentContent = Component|JQuery|string;

/**
 * Component options
 */
export type ComponentOptions = {
    element?: JQuery;
    emptyElement?: boolean;
    children?: (Component|JQuery|string|ComponentChildrenFunc)[];
};

/**
 * Component object
 */
export class Component {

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
    public constructor(opt?: ComponentOptions) {
        if (opt?.element) {
            this._element = opt?.element;
        } else {
            this._element = jQuery('body');
        }

        if (opt?.emptyElement) {
            this.empty();
        }

        this._children = [];

        if (opt?.children) {
            for (const child of opt?.children) {
                if (child instanceof Component) {
                    this._children.push(child);
                } else if(child instanceof Function) {
                    const subChildren = child();

                    for (const subChild of subChildren) {
                        if (subChild instanceof Component) {
                            this._children.push(subChild);
                        }

                        this.append(subChild);
                    }

                    continue;
                }

                this.append(child);
            }
        }
    }

    /**
     * Return the element from the component
     * @returns {JQuery<HTMLElement>}
     */
    public getElement(): JQuery {
        return this._element;
    }

    /**
     * Return all children (components)
     * @returns {Component[]}
     */
    public getChildren(): Component[] {
        return this._children;
    }

    /**
     * appendTo
     * @param {Component|string} telement
     */
    public appendTo(telement: Component|JQuery|string): void {
        if (telement instanceof Component) {
            this._element.appendTo(telement.getElement());
        } else {
            this._element.appendTo(telement);
        }
    }

    /**
     * append
     * @param {Component|string} telement
     */
    public append(telement: Component|JQuery|string): void {
        if (telement instanceof Component) {
            this._element.append(telement.getElement());
        } else {
            this._element.append(telement);
        }
    }

    /**
     * addClass
     * @param {string} aclass
     */
    public addClass(aclass: string): void {
        this._element.addClass(aclass);
    }

    /**
     * Remove all elements from element
     */
    public empty(): void {
        this._element.empty();
    }

    /**
     * Is an element empty?
     * @param {JQuery<HTMLElement>} element
     * @returns {boolean}
     */
    public static isEmpty(element: JQuery|Component): boolean {
        let tElement = element;

        if (tElement instanceof Component) {
            tElement = tElement.getElement();
        }

        if (tElement.has('*').length > 0) {
            return false;
        }

        const tmp = tElement.html();

        return tmp.length === 0;
    }

    /**
     * Append content (a single Component/JQuery/string or a list of them) into a target element.
     * Used by composite widgets to fill typed constructor slots (header, body, ...).
     * @param {JQuery} target
     * @param {ComponentContent|ComponentContent[]} content
     */
    public static appendContentTo(target: JQuery, content: ComponentContent|ComponentContent[]): void {
        const items = Array.isArray(content) ? content : [content];

        for (const item of items) {
            if (item instanceof Component) {
                target.append(item.getElement());
            } else {
                target.append(item);
            }
        }
    }
}