import {Lang} from '../../Lang/Lang';
import {ActionList, ActionListItem} from '../Content/List/ActionList';
import {NavbarPosition} from './NavbarPosition';

/**
 * Loads the dropdown items when the bell opens
 */
export type NotificationBellLoadFn = () => Promise<ActionListItem[]>;

/**
 * NotificationBell options
 */
export type NotificationBellOptions = {

    /**
     * icon classes, default 'fas fa-bell'
     */
    icon?: string;

    /**
     * tooltip
     */
    title?: string;

    /**
     * header above the items
     */
    header?: string;

    /**
     * text without items
     */
    emptyText?: string;

    /**
     * footer link, e.g. "Open inbox"
     */
    footer?: {title: string; onClick: () => void;};

    /**
     * items of the dropdown, loaded on open
     */
    load?: NotificationBellLoadFn;
};

/**
 * NotificationBell - navbar item with a count badge (red when `alert`) and a dropdown of items (ActionList items,
 * loaded on open) plus an optional footer link. The dropdown closes on outside clicks and after an item click.
 */
export class NotificationBell {

    /**
     * li element
     * @protected
     * @member {JQuery<HTMLLIElement>}
     */
    protected _element: JQuery<HTMLLIElement>;

    /**
     * badge
     * @protected
     * @member {JQuery<HTMLSpanElement>}
     */
    protected _badge: JQuery<HTMLSpanElement>;

    /**
     * dropdown menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _menu: JQuery<HTMLDivElement>;

    /**
     * options
     * @protected
     * @member {NotificationBellOptions}
     */
    protected _options: NotificationBellOptions;

    /**
     * outside click handler
     * @protected
     */
    protected _outside: (e: JQuery.ClickEvent) => void;

    /**
     * Constructor
     * @param {NavbarPosition} navbarPosition
     * @param {NotificationBellOptions} opt
     */
    public constructor(navbarPosition: NavbarPosition, opt?: NotificationBellOptions) {
        this._options = opt ?? {};
        this._element = jQuery<HTMLLIElement>('<li class="nav-item dropdown bambooo-notification-bell" />').appendTo(navbarPosition.getElement());

        const a = jQuery('<a class="nav-link position-relative" href="#" role="button" aria-haspopup="true" aria-expanded="false" />').appendTo(this._element);

        jQuery('<i aria-hidden="true" />').addClass(this._options.icon ?? 'fas fa-bell').appendTo(a);

        this._badge = jQuery<HTMLSpanElement>('<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill d-none" style="font-size: .6rem" />').appendTo(a);
        this._menu = jQuery<HTMLDivElement>('<div class="dropdown-menu dropdown-menu-lg p-0" style="min-width: 320px; max-width: 90vw; position: absolute; top: 100%; right: 0; left: auto" />')
        .appendTo(this._element);

        this.setTitle(this._options.title ?? Lang.t('Notifications'));

        a.on('click', (e: JQuery.ClickEvent): boolean => {
            e.preventDefault();
            e.stopPropagation();
            this.toggle();

            return false;
        });

        this._outside = (e: JQuery.ClickEvent): void => {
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
    public getElement(): JQuery<HTMLLIElement> {
        return this._element;
    }

    /**
     * Set the count (0 hides the badge); alert = red badge
     * @param {number} count
     * @param {boolean} alert
     */
    public setCount(count: number, alert: boolean = false): void {
        this._badge.text(count > 99 ? '99+' : `${count}`)
        .toggleClass('d-none', count <= 0)
        .toggleClass('text-bg-danger', alert)
        .toggleClass('text-bg-primary', !alert);
    }

    /**
     * Set the tooltip
     * @param {string} title
     */
    public setTitle(title: string): void {
        this._element.attr('title', title);
    }

    /**
     * Dropdown is open
     * @returns {boolean}
     */
    public isOpen(): boolean {
        return this._menu.hasClass('show');
    }

    /**
     * Open or close
     */
    public toggle(): void {
        if (this.isOpen()) {
            this.close();
        } else {
            this.open().then();
        }
    }

    /**
     * Open and load the items
     * @returns {Promise<void>}
     */
    public async open(): Promise<void> {
        this._menu.addClass('show');
        this._element.find('> a').attr('aria-expanded', 'true');

        if (this._options.load === undefined) {
            this.setItems([]);
            return;
        }

        this._menu.empty().append(jQuery('<div class="dropdown-item-text text-body-secondary small py-2" />').text(Lang.t('Loading …')));

        try {
            this.setItems(await this._options.load());
        } catch (e) {
            this._menu.empty().append(jQuery('<div class="dropdown-item-text text-danger small py-2" />').text(e instanceof Error ? e.message : String(e)));
        }
    }

    /**
     * Close
     */
    public close(): void {
        this._menu.removeClass('show');
        this._element.find('> a').attr('aria-expanded', 'false');
    }

    /**
     * Show items in the dropdown
     * @param {ActionListItem[]} items
     */
    public setItems(items: ActionListItem[]): void {
        this._menu.empty();

        const header = items.length === 0 ? this._options.emptyText ?? Lang.t('Nothing new') : this._options.header ?? '';

        if (header !== '') {
            jQuery('<div class="dropdown-header" />').text(header).appendTo(this._menu);
        }

        if (items.length > 0) {
            const group = jQuery('<div class="list-group list-group-flush" />').appendTo(this._menu);

            for (const item of items) {
                const click = item.onClick;
                const entry = ActionList.renderItem(click === undefined ? item : {
                    ...item,
                    onClick: (): void => {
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

            link.on('click', (e: JQuery.ClickEvent): void => {
                e.preventDefault();
                this.close();
                footer.onClick();
            });
        }
    }

    /**
     * Remove the bell
     */
    public destroy(): void {
        jQuery(document).off('click', this._outside);
        this._element.remove();
    }

}
