"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Callout = exports.CalloutType = void 0;
const Widget_1 = require("../../Widget");
/**
 * CalloutType
 */
var CalloutType;
(function (CalloutType) {
    CalloutType["warning"] = "callout-warning";
    CalloutType["danger"] = "callout-danger";
    CalloutType["info"] = "callout-info";
    CalloutType["success"] = "callout-success";
    CalloutType["default"] = "";
})(CalloutType || (exports.CalloutType = CalloutType = {}));
/**
 * Callout object
 */
class Callout extends Widget_1.Widget {
    /**
     * Title element
     * @protected
     */
    _title;
    /**
     * Body element
     * @protected
     */
    _body;
    /**
     * Constructor
     * @param {CalloutOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const type = options.type ?? CalloutType.info;
        const classes = ['callout'];
        if (type !== CalloutType.default) {
            classes.push(type);
        }
        options.class = classes.concat(options.class);
        super(options);
        this._title = jQuery('<h5/>').appendTo(this._element);
        this._body = jQuery('<p/>').appendTo(this._element);
        if (options.title !== undefined) {
            this.setTitle(options.title);
        }
        if (options.body !== undefined) {
            this.addBody(options.body);
        }
    }
    /**
     * Set title
     * @param {string} title
     */
    setTitle(title) {
        this._title.empty().append(title);
    }
    /**
     * Add content to the body
     * @param {JQuery|string} value
     */
    addBody(value) {
        this._body.append(value);
    }
    /**
     * Return the body element
     * @returns {JQuery<HTMLElement>}
     */
    getBody() {
        return this._body;
    }
}
exports.Callout = Callout;
