import {Widget, WidgetOptions} from '../Widget';
import {SidebarMenuItem} from './SidebarMenuItem';

/**
 * SidebarMenu options
 */
export type SidebarMenuOptions = WidgetOptions & {

    /**
     * Initial menu items
     * @member {SidebarMenuItem[]}
     */
    items?: SidebarMenuItem[];
};

/**
 * SidebarMenu object (the sidebar nav + treeview list)
 */
export class SidebarMenu extends Widget {

    /**
     * ul element
     * @protected
     * @member {JQuery}
     */
    protected _ulElement: JQuery;

    /**
     * Items
     * @protected
     * @member {SidebarMenuItem[]}
     */
    protected _items: SidebarMenuItem[] = [];

    /**
     * Constructor
     * @param {SidebarMenuOptions} opt
     */
    public constructor(opt?: SidebarMenuOptions) {
        let options: SidebarMenuOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<nav class="mt-2" />');

        super(options);

        this._ulElement = jQuery('<ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false" />').appendTo(this._element);

        if (options.items !== undefined) {
            for (const item of options.items) {
                this.addMenuItem(item);
            }
        }
    }

    /**
     * Get nav element
     * @returns {JQuery}
     */
    public getNavElement(): JQuery {
        return this._element;
    }

    /**
     * Get ul element
     * @returns {JQuery}
     */
    public getUlElement(): JQuery {
        return this._ulElement;
    }

    /**
     * Add menu item
     * @param {SidebarMenuItem} menuItem
     */
    public addMenuItem(menuItem: SidebarMenuItem): void {
        this._items.push(menuItem);
    }

    /**
     * Clear all menu items
     */
    public clear(): void {
        this._ulElement.empty();
        this._items = [];
    }

    /**
     * Get menu item by name
     * @param {string} name
     * @returns {SidebarMenuItem|null}
     */
    public getMenuItem(name: string): SidebarMenuItem|null {
        for (const item of this._items) {
            if (item.getName() === name) {
                return item;
            }
        }

        return null;
    }

    /**
     * initTreeview
     */
    public initTreeview(): void {
        const oscontent = this._element.parent().find('.os-content');

        if (oscontent.length > 0) {
            this._element.detach().appendTo(oscontent);
        }

        if (typeof (this._ulElement as any).Treeview === 'function') {
            (this._ulElement as any).Treeview();
        }
    }

}
