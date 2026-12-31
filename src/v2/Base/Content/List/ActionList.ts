import {Widget, WidgetOptions} from '../../Widget';
import {BadgeType} from '../Badge/Badge';
import {ButtonClass} from '../Button/ButtonClass';
import {EmptyState} from '../Empty/EmptyState';

/**
 * Badge of an ActionList item
 */
export type ActionListBadge = {
    text: string;
    type?: BadgeType|`${BadgeType}`;
};

/**
 * Button of an ActionList item
 */
export type ActionListAction = {
    title: string;

    /**
     * icon classes, e.g. 'fa-solid fa-play'
     */
    icon?: string;
    btnClass?: ButtonClass|`${ButtonClass}`;

    /**
     * show only the icon (title as tooltip)
     */
    iconOnly?: boolean;
    onClick: () => void;
};

/**
 * Item of an ActionList (all texts are plain text)
 */
export type ActionListItem = {
    id: string;
    title: string;
    subtitle?: string;

    /**
     * icon classes in front of the title
     */
    icon?: string;
    badges?: ActionListBadge[];

    /**
     * small text on the right, e.g. a due date or the age
     */
    meta?: string;

    /**
     * meta in red, e.g. overdue
     */
    metaAlert?: boolean;

    /**
     * click on the item (the actions do not trigger it)
     */
    onClick?: () => void;
    actions?: ActionListAction[];
};

/**
 * ActionList options
 */
export type ActionListOptions = WidgetOptions & {
    items?: ActionListItem[];

    /**
     * text when empty ('' = nothing)
     */
    emptyText?: string;

    /**
     * icon when empty
     */
    emptyIcon?: string;

    /**
     * flush (no outer borders, inside cards)
     */
    flush?: boolean;
};

/**
 * ActionList - a list of things to act on (tasks, processes, notifications): title, subtitle, badges, a meta text
 * (due date, age) and buttons per item; the item itself can be clickable. Built on Bootstrap list groups.
 */
export class ActionList extends Widget {

    /**
     * list element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _list: JQuery<HTMLDivElement>;

    /**
     * empty state
     * @protected
     * @member {EmptyState}
     */
    protected _empty: EmptyState;

    /**
     * items
     * @protected
     * @member {ActionListItem[]}
     */
    protected _items: ActionListItem[] = [];

    /**
     * Constructor
     * @param {ActionListOptions} opt
     */
    public constructor(opt?: ActionListOptions) {
        const options: ActionListOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['bambooo-action-list'].concat(options.class);

        super(options);

        this._list = jQuery<HTMLDivElement>('<div class="list-group"/>').toggleClass('list-group-flush', options.flush !== false).appendTo(this._element);
        this._empty = new EmptyState({icon: options.emptyIcon ?? 'fas fa-inbox', text: options.emptyText ?? '', class: 'py-4'});
        this._empty.appendTo(this._element);
        this.setItems(options.items ?? []);
    }

    /**
     * Replace the items
     * @param {ActionListItem[]} items
     */
    public setItems(items: ActionListItem[]): void {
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
    public getItems(): ActionListItem[] {
        return [...this._items];
    }

    /**
     * Set the empty text
     * @param {string} text
     * @param {string} [title]
     */
    public setEmptyText(text: string, title: string = ''): void {
        this._empty.setText(text);
        this._empty.setTitle(title);
    }

    /**
     * Element of one item (also used by NotificationBell)
     * @param {ActionListItem} item
     * @param {string} [tag] div, a or button
     * @returns {JQuery}
     */
    public static renderItem(item: ActionListItem, tag: string = 'div'): JQuery {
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
                jQuery('<span class="badge"/>').addClass(badge.type ?? BadgeType.secondary).text(badge.text).appendTo(badges);
            }
        }

        if (item.meta !== undefined && item.meta !== '') {
            jQuery('<span/>').addClass(item.metaAlert === true ? 'text-danger fw-semibold' : 'text-body-secondary').text(item.meta).appendTo(side);
        }

        if ((item.actions ?? []).length > 0) {
            const actions = jQuery('<div class="d-flex gap-1 align-self-center"/>').appendTo(el);

            for (const action of item.actions ?? []) {
                const button = jQuery('<button type="button" class="btn btn-sm"/>')
                .addClass(action.btnClass ?? ButtonClass.default)
                .attr('title', action.title)
                .appendTo(actions);

                if (action.icon !== undefined) {
                    button.append(jQuery('<i aria-hidden="true"/>').addClass(action.icon));
                }

                if (action.iconOnly !== true || action.icon === undefined) {
                    button.append(jQuery('<span/>').toggleClass('ms-1', action.icon !== undefined).text(action.title));
                }

                button.on('click', (e: JQuery.ClickEvent): void => {
                    e.preventDefault();
                    e.stopPropagation();
                    action.onClick();
                });
            }
        }

        if (clickable) {
            el.on('click', (e: JQuery.ClickEvent): void => {
                e.preventDefault();
                item.onClick?.();
            });
            el.on('keydown', (e: JQuery.KeyDownEvent): void => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.onClick?.();
                }
            });
        }

        return el;
    }

}
