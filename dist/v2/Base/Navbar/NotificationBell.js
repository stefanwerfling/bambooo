"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationBell = void 0;
const Lang_1 = require("../../Lang/Lang");
const ActionList_1 = require("../Content/List/ActionList");
/**
 * NotificationBell - navbar item with a count badge (red when `alert`) and a dropdown of items (ActionList items,
 * loaded on open) plus an optional footer link. The dropdown closes on outside clicks and after an item click.
 */
class NotificationBell {
    /**
     * li element
     * @protected
     * @member {JQuery<HTMLLIElement>}
     */
    _element;
    /**
     * badge
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    _badge;
    /**
     * dropdown menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _menu;
    /**
     * options
     * @protected
     * @member {NotificationBellOptions}
     */
    _options;
    /**
     * outside click handler
     * @protected
     */
    _outside;
    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {NotificationBellOptions} opt
     */
    constructor(navbarPosition, opt) {
        this._options = opt ?? {};
        this._element = jQuery('<li class="nav-item dropdown bambooo-notification-bell" />').appendTo(navbarPosition.getElement());
        const a = jQuery('<a class="nav-link position-relative" href="#" role="button" aria-haspopup="true" aria-expanded="false" />').appendTo(this._element);
        jQuery('<i aria-hidden="true" />').addClass(this._options.icon ?? 'fas fa-bell').appendTo(a);
        this._badge = jQuery('<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill d-none" style="font-size: .6rem" />').appendTo(a);
        this._menu = jQuery('<div class="dropdown-menu dropdown-menu-lg p-0" style="min-width: 320px; max-width: 90vw; position: absolute; top: 100%; right: 0; left: auto" />')
            .appendTo(this._element);
        this.setTitle(this._options.title ?? Lang_1.Lang.t('Notifications'));
        a.on('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.toggle();
            return false;
        });
        this._outside = (e) => {
            if (jQuery(e.target).closest(this._element).length === 0) {
                this.close();
            }
        };
        jQuery(document).on('click', this._outside);
    }
    /**
     * Return the li element
     * @returns {JQuery<HTMLLIElement>}
     */
    getElement() {
        return this._element;
    }
    /**
     * Set the count (0 hides the badge); alert = red badge
     * @param {number} count
     * @param {boolean} alert
     */
    setCount(count, alert = false) {
        this._badge.text(count > 99 ? '99+' : `${count}`)
            .toggleClass('d-none', count <= 0)
            .toggleClass('text-bg-danger', alert)
            .toggleClass('text-bg-primary', !alert);
    }
    /**
     * Set the tooltip
     * @param {string} title
     */
    setTitle(title) {
        this._element.attr('title', title);
    }
    /**
     * Dropdown is open
     * @returns {boolean}
     */
    isOpen() {
        return this._menu.hasClass('show');
    }
    /**
     * Open or close
     */
    toggle() {
        if (this.isOpen()) {
            this.close();
        }
        else {
            this.open().then();
        }
    }
    /**
     * Open and load the items
     * @returns {Promise<void>}
     */
    async open() {
        this._menu.addClass('show');
        this._element.find('> a').attr('aria-expanded', 'true');
        if (this._options.load === undefined) {
            this.setItems([]);
            return;
        }
        this._menu.empty().append(jQuery('<div class="dropdown-item-text text-body-secondary small py-2" />').text(Lang_1.Lang.t('Loading …')));
        try {
            this.setItems(await this._options.load());
        }
        catch (e) {
            this._menu.empty().append(jQuery('<div class="dropdown-item-text text-danger small py-2" />').text(e instanceof Error ? e.message : String(e)));
        }
    }
    /**
     * Close
     */
    close() {
        this._menu.removeClass('show');
        this._element.find('> a').attr('aria-expanded', 'false');
    }
    /**
     * Show items in the dropdown
     * @param {ActionListItem[]} items
     */
    setItems(items) {
        this._menu.empty();
        const header = items.length === 0 ? this._options.emptyText ?? Lang_1.Lang.t('Nothing new') : this._options.header ?? '';
        if (header !== '') {
            jQuery('<div class="dropdown-header" />').text(header).appendTo(this._menu);
        }
        if (items.length > 0) {
            const group = jQuery('<div class="list-group list-group-flush" />').appendTo(this._menu);
            for (const item of items) {
                const click = item.onClick;
                const entry = ActionList_1.ActionList.renderItem(click === undefined ? item : {
                    ...item,
                    onClick: () => {
                        this.close();
                        click();
                    }
                }).addClass('py-2 border-0');
                group.append(entry);
            }
        }
        const footer = this._options.footer;
        if (footer !== undefined) {
            jQuery('<div class="dropdown-divider m-0" />').appendTo(this._menu);
            const link = jQuery('<a href="#" class="dropdown-item dropdown-footer text-center small py-2" />').text(footer.title).appendTo(this._menu);
            link.on('click', (e) => {
                e.preventDefault();
                this.close();
                footer.onClick();
            });
        }
    }
    /**
     * Remove the bell
     */
    destroy() {
        jQuery(document).off('click', this._outside);
        this._element.remove();
    }
}
exports.NotificationBell = NotificationBell;
