"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarMenuItem = void 0;
const Component_1 = require("../Component");
/**
 * SidebarMenuItem
 */
class SidebarMenuItem {
    /**
     * li element
     * @private
     * @member {JQuery}
     */
    _liElement;
    /**
     * a element
     * @private
     * @member {JQuery}
     */
    _aElement;
    /**
     * i element
     * @private
     * @member {JQuery}
     */
    _iElement;
    /**
     * p element
     * @private
     * @member {JQuery}
     */
    _pElement;
    /**
     * Name
     * @private
     * @member {string}
     */
    _name = 'unknow';
    /**
     * Icon class
     * @private
     * @member {string}
     */
    _iconClass = 'fa-circle';
    /**
     * Constructor
     * @param {SidebarMenu|SidebarMenuTree} sidebar
     * @param {boolean} isSubItem
     * @param {SidebarMenuItemOptions} opt
     */
    constructor(sidebar, isSubItem = false, opt) {
        this._liElement = jQuery('<li class="nav-item" />').appendTo(sidebar.getUlElement());
        this._aElement = jQuery('<a href="#" class="nav-link" />').appendTo(this._liElement);
        this._iElement = jQuery('<i />').appendTo(this._aElement);
        this._iElement.addClass(`nav-icon fas ${this._iconClass}`);
        this._pElement = jQuery('<p />').appendTo(this._aElement);
        if (isSubItem) {
            this._aElement.css({
                'padding-left': '2em'
            });
        }
        sidebar.addMenuItem(this);
        if (opt?.name !== undefined) {
            this.setName(opt.name);
        }
        if (opt?.title !== undefined) {
            this.setTitle(opt.title);
        }
        if (opt?.iconClass !== undefined) {
            this.setIconClass(opt.iconClass);
        }
        if (opt?.symbolColor !== undefined) {
            this.setSymbolColor(opt.symbolColor);
        }
        if (opt?.active !== undefined) {
            this.setActiv(opt.active);
        }
        if (opt?.click !== undefined) {
            this.setClick(opt.click);
        }
    }
    /**
     * setSymbolColor
     * @param {string} acolor
     */
    setSymbolColor(acolor) {
        this._iElement.css({
            color: acolor
        });
    }
    /**
     * setActiv
     * @param {boolean} activ
     */
    setActiv(activ) {
        this._aElement.removeClass().addClass('nav-link');
        if (activ) {
            this._aElement.addClass('active');
        }
    }
    /**
     * setMenuOpen — mark the item's treeview as open (AdminLTE 4 .menu-open)
     * @param {boolean} open
     */
    setMenuOpen(open) {
        if (open) {
            this._liElement.addClass('menu-open');
        }
        else {
            this._liElement.removeClass('menu-open');
        }
    }
    /**
     * setIconClass
     * @param {string} iconClass
     */
    setIconClass(iconClass) {
        this._iconClass = iconClass;
        this._iElement.removeClass().addClass(`nav-icon fas ${this._iconClass}`);
    }
    /**
     * setTitle
     * @param {ComponentContent} title
     */
    setTitle(title) {
        Component_1.Component.appendContentTo(this._pElement.empty(), title);
    }
    /**
     * setClick
     * @param {SidebarMenuItemClickFn} onClickFn
     */
    setClick(onClickFn) {
        this._aElement.off('click').on('click', onClickFn);
    }
    /**
     * Set the left indentation (in em) of the item's link, used to visually
     * nest deeper treeview levels so a sub-entry is recognisable at a glance.
     * @param {number} em
     */
    setIndent(em) {
        this._aElement.css({
            'padding-left': `${em}em`
        });
    }
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement() {
        return this._liElement;
    }
    /**
     * getPElement
     * @returns {JQuery}
     */
    getPElement() {
        return this._pElement;
    }
    /**
     * setName
     * @param {string} name
     */
    setName(name) {
        this._name = name;
    }
    /**
     * getName
     * @returns {string}
     */
    getName() {
        return this._name;
    }
}
exports.SidebarMenuItem = SidebarMenuItem;
