"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = exports.CardShape = exports.CardLine = exports.CardType = exports.CardBodyType = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
const CardToolButton_1 = require("./CardToolButton");
/**
 * CardBodyType
 */
var CardBodyType;
(function (CardBodyType) {
    CardBodyType["none"] = "";
    CardBodyType["table"] = "table-responsive p-0";
    CardBodyType["profile"] = "box-profile";
})(CardBodyType || (exports.CardBodyType = CardBodyType = {}));
/**
 * CardType
 */
var CardType;
(function (CardType) {
    CardType["none"] = "";
    CardType["primary"] = "card-primary";
    CardType["success"] = "card-success";
    CardType["warning"] = "card-warning";
    CardType["danger"] = "card-danger";
    CardType["info"] = "card-info";
    CardType["secondary"] = "card-secondary";
})(CardType || (exports.CardType = CardType = {}));
/**
 * CardLine
 */
var CardLine;
(function (CardLine) {
    CardLine["none"] = "";
    CardLine["outline"] = "card-outline";
})(CardLine || (exports.CardLine = CardLine = {}));
/**
 * CardShape
 */
var CardShape;
(function (CardShape) {
    CardShape["none"] = "";
    CardShape["row"] = "card-row";
})(CardShape || (exports.CardShape = CardShape = {}));
/**
 * Card object
 */
class Card extends Widget_1.Widget {
    /**
     * header element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _header;
    /**
     * title element
     * @protected
     * @member {JQuery<HTMLHeadingElement>}
     */
    _title;
    /**
     * tools element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _tools;
    /**
     * body element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _body;
    /**
     * footer element
     * @protected
     * @member {JQuery<HTMLDivElement>|null}
     */
    _footer = null;
    /**
     * overlay element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _overlay;
    /**
     * Constructor
     * @param {CardOptions} opt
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
        const bodyType = options.bodyType ?? CardBodyType.table;
        const cardType = options.cardType ?? CardType.none;
        const cardLine = options.cardLine ?? CardLine.none;
        const cardShape = options.cardShape ?? CardShape.none;
        const classes = ['card'];
        for (const value of [cardShape, cardType, cardLine]) {
            if (value !== '') {
                classes.push(value);
            }
        }
        options.class = classes.concat(options.class);
        super(options);
        this._header = jQuery('<div class="card-header"/>').appendTo(this._element);
        this._title = jQuery('<h3 class="card-title"/>').appendTo(this._header);
        this._tools = jQuery('<div class="card-tools"/>').appendTo(this._header);
        const bodyClass = bodyType === CardBodyType.none ? 'card-body' : `card-body ${bodyType}`;
        this._body = jQuery(`<div class="${bodyClass}" />`).appendTo(this._element);
        this._overlay = jQuery('<div class="overlay"><i class="fas fa-2x fa-sync-alt fa-spin"></i></div>').appendTo(this._element);
        this.hideLoading();
        if (options.title !== undefined) {
            this.setTitle(options.title);
        }
        if (options.tools !== undefined) {
            Component_1.Component.appendContentTo(this._tools, options.tools);
        }
        if (options.header !== undefined) {
            Component_1.Component.appendContentTo(this._header, options.header);
        }
        if (options.body !== undefined) {
            Component_1.Component.appendContentTo(this._body, options.body);
        }
        if (options.footer !== undefined) {
            Component_1.Component.appendContentTo(this.getFooterElement(), options.footer);
        }
        if (options.headerVisible === false) {
            this.hideHeader();
        }
    }
    /**
     * getMainElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getMainElement() {
        return this._element;
    }
    /**
     * setTitle
     * @param {string|JQuery} title
     */
    setTitle(title) {
        Component_1.Component.appendContentTo(this._title.empty(), title);
    }
    /**
     * getHeaderElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getHeaderElement() {
        return this._header;
    }
    /**
     * getTitleElement
     * @returns {JQuery<HTMLHeadingElement>}
     */
    getTitleElement() {
        return this._title;
    }
    /**
     * getToolsElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getToolsElement() {
        return this._tools;
    }
    /**
     * Add a collapse / maximize / remove tool button to the card header (wired
     * via AdminLTE 4's `data-lte-toggle`).
     * @param {CardToolAction} action
     * @param {string} title
     * @returns {CardToolButton}
     */
    addToolButton(action, title) {
        const button = new CardToolButton_1.CardToolButton({ action, title });
        button.appendTo(this._tools);
        return button;
    }
    /**
     * getBodyElement
     * @returns {JQuery<HTMLDivElement>}
     */
    getBodyElement() {
        return this._body;
    }
    /**
     * emptyBody
     */
    emptyBody() {
        this._body.empty();
    }
    /**
     * showLoading
     */
    showLoading() {
        this._overlay.show();
    }
    /**
     * hideLoading
     */
    hideLoading() {
        this._overlay.hide();
    }
    /**
     * hideHeader
     */
    hideHeader() {
        this._header.hide();
    }
    /**
     * Return the footer element
     * @returns {JQuery<HTMLDivElement>}
     */
    getFooterElement() {
        if (this._footer === null) {
            this._footer = jQuery('<div class="card-footer"></div>').appendTo(this._element);
        }
        return this._footer;
    }
}
exports.Card = Card;
