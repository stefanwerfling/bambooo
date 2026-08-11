import {Component, ComponentContent} from '../Component';
import {SidebarMenu} from './SidebarMenu';
import {SidebarMenuTree} from './SidebarMenuTree';

/**
 * Type sidebar menu item click fn
 */
export type SidebarMenuItemClickFn = (event: JQuery.ClickEvent) => void;

/**
 * SidebarMenuItem options
 */
export type SidebarMenuItemOptions = {

    /**
     * Name
     * @member {string}
     */
    name?: string;

    /**
     * Title
     * @member {ComponentContent}
     */
    title?: ComponentContent;

    /**
     * Icon class
     * @member {string}
     */
    iconClass?: string;

    /**
     * Symbol color
     * @member {string}
     */
    symbolColor?: string;

    /**
     * Active state
     * @member {boolean}
     */
    active?: boolean;

    /**
     * On click callback
     * @member {SidebarMenuItemClickFn}
     */
    click?: SidebarMenuItemClickFn;
};

/**
 * SidebarMenuItem
 */
export class SidebarMenuItem {

    /**
     * li element
     * @private
     * @member {JQuery}
     */
    private readonly _liElement: JQuery;

    /**
     * a element
     * @private
     * @member {JQuery}
     */
    private readonly _aElement: JQuery;

    /**
     * i element
     * @private
     * @member {JQuery}
     */
    private readonly _iElement: JQuery;

    /**
     * p element
     * @private
     * @member {JQuery}
     */
    private readonly _pElement: JQuery;

    /**
     * Name
     * @private
     * @member {string}
     */
    private _name: string = 'unknow';

    /**
     * Icon class
     * @private
     * @member {string}
     */
    private _iconClass: string = 'fa-circle';

    /**
     * Constructor
     * @param {SidebarMenu|SidebarMenuTree} sidebar
     * @param {boolean} isSubItem
     * @param {SidebarMenuItemOptions} opt
     */
    public constructor(sidebar: SidebarMenu|SidebarMenuTree, isSubItem: boolean = false, opt?: SidebarMenuItemOptions) {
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
    public setSymbolColor(acolor: string): void {
        this._iElement.css({
            color: acolor
        });
    }

    /**
     * setActiv
     * @param {boolean} activ
     */
    public setActiv(activ: boolean): void {
        this._aElement.removeClass().addClass('nav-link');

        if (activ) {
            this._aElement.addClass('active');
        }
    }

    /**
     * setMenuOpen — mark the item's treeview as open (AdminLTE 4 .menu-open)
     * @param {boolean} open
     */
    public setMenuOpen(open: boolean): void {
        if (open) {
            this._liElement.addClass('menu-open');
        } else {
            this._liElement.removeClass('menu-open');
        }
    }

    /**
     * setIconClass
     * @param {string} iconClass
     */
    public setIconClass(iconClass: string): void {
        this._iconClass = iconClass;
        this._iElement.removeClass().addClass(`nav-icon fas ${this._iconClass}`);
    }

    /**
     * setTitle
     * @param {ComponentContent} title
     */
    public setTitle(title: ComponentContent): void {
        Component.appendContentTo(this._pElement.empty(), title);
    }

    /**
     * setClick
     * @param {SidebarMenuItemClickFn} onClickFn
     */
    public setClick(onClickFn: SidebarMenuItemClickFn): void {
        this._aElement.off('click').on('click', onClickFn);
    }

    /**
     * Set the left indentation (in em) of the item's link, used to visually
     * nest deeper treeview levels so a sub-entry is recognisable at a glance.
     * @param {number} em
     */
    public setIndent(em: number): void {
        this._aElement.css({
            'padding-left': `${em}em`
        });
    }

    /**
     * getLiElement
     * @returns {JQuery}
     */
    public getLiElement(): JQuery {
        return this._liElement;
    }

    /**
     * getPElement
     * @returns {JQuery}
     */
    public getPElement(): JQuery {
        return this._pElement;
    }

    /**
     * setName
     * @param {string} name
     */
    public setName(name: string): void {
        this._name = name;
    }

    /**
     * getName
     * @returns {string}
     */
    public getName(): string {
        return this._name;
    }

}
