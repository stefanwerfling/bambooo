/**
 * A value that can be picked by its path (e.g. a param `order.total` known at a point of a workflow)
 */
export type PathItem = {

    /**
     * dot path, children follow their parent (`order`, `order.total`)
     */
    path: string;

    /**
     * value type, picks the icon (string, number, boolean, date, object, array, unknown …)
     */
    type?: string;

    /**
     * label for people (e.g. of a form field)
     */
    label?: string;

    /**
     * longer text (tooltip)
     */
    description?: string;

    /**
     * where the value comes from (shown muted)
     */
    source?: string;

    /**
     * not always set
     */
    partial?: boolean;

    /**
     * example value (e.g. of a test run), shown muted beside the name
     */
    sample?: string;
};

/**
 * Texts and icons of path widgets
 */
export type PathTexts = {

    /**
     * type -> name for people (default the type)
     */
    typeLabel?: (type: string) => string;

    /**
     * badge of partial items, default 'not always set'
     */
    partial?: string;

    /**
     * menu without items, default 'No values known here.'
     */
    empty?: string;

    /**
     * menu without matches, default 'No match.'
     */
    noMatch?: string;

    /**
     * search field placeholder, default 'Search values'
     */
    search?: string;
};
