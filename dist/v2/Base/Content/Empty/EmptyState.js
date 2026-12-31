"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmptyState = void 0;
const ButtonClass_1 = require("../Button/ButtonClass");
const ButtonDefault_1 = require("../Button/ButtonDefault");
const Widget_1 = require("../../Widget");
const Lang_1 = require("../../../Lang/Lang");
/**
 * EmptyState - centered icon, title, text and an optional action for empty lists (all texts are plain text)
 */
class EmptyState extends Widget_1.Widget {
    /**
     * icon
     * @protected
     * @member {JQuery<HTMLElement>}
     */
    _icon;
    /**
     * title
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _title;
    /**
     * text
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _text;
    /**
     * action button
     * @protected
     * @member {ButtonDefault|null}
     */
    _button = null;
    /**
     * Constructor
     * @param {EmptyStateOptions} opt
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
        options.class = ['bambooo-empty-state', 'text-center', 'text-body-secondary', 'py-5'].concat(options.class);
        super(options);
        this._icon = jQuery('<i aria-hidden="true"/>').appendTo(jQuery('<div class="mb-3"/>').appendTo(this._element));
        this._title = jQuery('<div class="fs-5 fw-semibold mb-1"/>').appendTo(this._element);
        this._text = jQuery('<div class="mb-3"/>').appendTo(this._element);
        this.setIcon(options.icon ?? 'fas fa-inbox');
        this.setTitle(options.title ?? '');
        this.setText(options.text ?? '');
        if (options.action !== undefined) {
            this.setAction(options.actionTitle ?? Lang_1.Lang.t('Create'), options.action);
        }
    }
    /**
     * Set the icon classes ('' hides the icon)
     * @param {string} icon
     */
    setIcon(icon) {
        this._icon.attr('class', `${icon} fa-3x`).parent().toggle(icon !== '');
    }
    /**
     * Set the title
     * @param {string} title
     */
    setTitle(title) {
        this._title.text(title).toggle(title !== '');
    }
    /**
     * Set the text
     * @param {string} text
     */
    setText(text) {
        this._text.text(text).toggle(text !== '');
    }
    /**
     * Set the action (null removes it)
     * @param {string} title
     * @param {EmptyStateActionFn|null} action
     */
    setAction(title, action) {
        this._button?.getElement().remove();
        this._button = null;
        if (action === null) {
            return;
        }
        this._button = new ButtonDefault_1.ButtonDefault({ title: title, btnClass: ButtonClass_1.ButtonClass.primary, shape: '' });
        this._button.setOnClickFn(action);
        this._button.appendTo(this._element);
    }
}
exports.EmptyState = EmptyState;
