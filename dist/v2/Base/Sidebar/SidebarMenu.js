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
        this._ulElement = jQuery('<ul class="nav sidebar-menu flex-column" data-lte-toggle="treeview" role="navigation" data-accordion="false" id="navigation" />').appendTo(this._element);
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
        // AdminLTE 4 wires treeview via document-level data-lte-toggle delegation; nothing to init.
    }
}
exports.SidebarMenu = SidebarMenu;
