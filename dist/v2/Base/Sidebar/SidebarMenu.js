"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarMenu = void 0;
const Widget_1 = require("../Widget");
/**
 * SidebarMenu object (the sidebar nav + treeview list)
 */
class SidebarMenu extends Widget_1.Widget {
    /**
     * ul element
     * @protected
     * @member {JQuery}
     */
    _ulElement;
    /**
     * Items
     * @protected
     * @member {SidebarMenuItem[]}
     */
    _items = [];
    /**
     * Constructor
     * @param {SidebarMenuOptions} opt
     */
    constructor(opt) {
        let options = {};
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
    getNavElement() {
        return this._element;
    }
    /**
     * Get ul element
     * @returns {JQuery}
     */
    getUlElement() {
        return this._ulElement;
    }
    /**
     * Add menu item
     * @param {SidebarMenuItem} menuItem
     */
    addMenuItem(menuItem) {
        this._items.push(menuItem);
    }
    /**
     * Clear all menu items
     */
    clear() {
        this._ulElement.empty();
        this._items = [];
    }
    /**
     * Get menu item by name
     * @param {string} name
     * @returns {SidebarMenuItem|null}
     */
    getMenuItem(name) {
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
    initTreeview() {
        const oscontent = this._element.parent().find('.os-content');
        if (oscontent.length > 0) {
            this._element.detach().appendTo(oscontent);
        }
        if (typeof this._ulElement.Treeview === 'function') {
            this._ulElement.Treeview();
        }
    }
}
exports.SidebarMenu = SidebarMenu;
