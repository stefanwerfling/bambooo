"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActionList = void 0;
const Widget_1 = require("../../Widget");
const Badge_1 = require("../Badge/Badge");
const ButtonClass_1 = require("../Button/ButtonClass");
const EmptyState_1 = require("../Empty/EmptyState");
/**
 * ActionList - a list of things to act on (tasks, processes, notifications): title, subtitle, badges, a meta text
 * (due date, age) and buttons per item; the item itself can be clickable. Built on Bootstrap list groups.
 */
class ActionList extends Widget_1.Widget {
    /**
     * list element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _list;
    /**
     * empty state
     * @protected
     * @member {EmptyState}
     */
    _empty;
    /**
     * items
     * @protected
     * @member {ActionListItem[]}
     */
    _items = [];
    /**
     * Constructor
     * @param {ActionListOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-action-list'].concat(options.class);
        super(options);
        this._list = jQuery('<div class="list-group"/>').toggleClass('list-group-flush', options.flush !== false).appendTo(this._element);
        this._empty = new EmptyState_1.EmptyState({ icon: options.emptyIcon ?? 'fas fa-inbox', text: options.emptyText ?? '', class: 'py-4' });
        this._empty.appendTo(this._element);
        this.setItems(options.items ?? []);
    }
    /**
     * Replace the items
     * @param {ActionListItem[]} items
     */
    setItems(items) {
        this._items = [...items];
        this._list.empty();
        for (const item of this._items) {
            this._list.append(ActionList.renderItem(item));
        }
        this._list.toggle(this._items.length > 0);
        this._empty.getElement().toggle(this._items.length === 0);
    }
    /**
     * Return the items
     * @returns {ActionListItem[]}
     */
    getItems() {
        return [...this._items];
    }
    /**
     * Set the empty text
     * @param {string} text
     * @param {string} [title]
     */
    setEmptyText(text, title = '') {
        this._empty.setText(text);
        this._empty.setTitle(title);
    }
    /**
     * Element of one item (also used by NotificationBell)
     * @param {ActionListItem} item
     * @param {string} [tag] div, a or button
     * @returns {JQuery}
     */
    static renderItem(item, tag = 'div') {
        const clickable = item.onClick !== undefined;
        const el = jQuery(`<${tag}/>`)
            .addClass('list-group-item d-flex justify-content-between align-items-start gap-2')
            .toggleClass('list-group-item-action', clickable)
            .attr('data-id', item.id);
        if (clickable) {
            el.css('cursor', 'pointer').attr('role', 'button').attr('tabindex', '0');
        }
        const main = jQuery('<div class="text-start flex-grow-1" style="min-width: 0"/>').appendTo(el);
        const title = jQuery('<div class="fw-semibold text-truncate text-body"/>').appendTo(main);
        if (item.icon !== undefined && item.icon !== '') {
            title.append(jQuery('<i class="me-2" aria-hidden="true"/>').addClass(item.icon));
        }
        title.append(jQuery('<span/>').text(item.title));
        if (item.subtitle !== undefined && item.subtitle !== '') {
            jQuery('<div class="small text-body-secondary text-truncate"/>').text(item.subtitle).appendTo(main);
        }
        const side = jQuery('<div class="d-flex flex-column align-items-end gap-1 small text-nowrap"/>').appendTo(el);
        if ((item.badges ?? []).length > 0) {
            const badges = jQuery('<div class="d-flex gap-1"/>').appendTo(side);
            for (const badge of item.badges ?? []) {
                jQuery('<span class="badge"/>').addClass(badge.type ?? Badge_1.BadgeType.secondary).text(badge.text).appendTo(badges);
            }
        }
        if (item.meta !== undefined && item.meta !== '') {
            jQuery('<span/>').addClass(item.metaAlert === true ? 'text-danger fw-semibold' : 'text-body-secondary').text(item.meta).appendTo(side);
        }
        if ((item.actions ?? []).length > 0) {
            const actions = jQuery('<div class="d-flex gap-1 align-self-center"/>').appendTo(el);
            for (const action of item.actions ?? []) {
                const button = jQuery('<button type="button" class="btn btn-sm"/>')
                    .addClass(action.btnClass ?? ButtonClass_1.ButtonClass.default)
                    .attr('title', action.title)
                    .appendTo(actions);
                if (action.icon !== undefined) {
                    button.append(jQuery('<i aria-hidden="true"/>').addClass(action.icon));
                }
                if (action.iconOnly !== true || action.icon === undefined) {
                    button.append(jQuery('<span/>').toggleClass('ms-1', action.icon !== undefined).text(action.title));
                }
                button.on('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    action.onClick();
                });
            }
        }
        if (clickable) {
            el.on('click', (e) => {
                e.preventDefault();
                item.onClick?.();
            });
            el.on('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.onClick?.();
                }
            });
        }
        return el;
    }
}
exports.ActionList = ActionList;
