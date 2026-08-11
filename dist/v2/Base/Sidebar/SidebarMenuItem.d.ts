import { ComponentContent } from '../Component';
import { SidebarMenu } from './SidebarMenu';
import { SidebarMenuTree } from './SidebarMenuTree';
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
export declare class SidebarMenuItem {
    /**
     * li element
     * @private
     * @member {JQuery}
     */
    private readonly _liElement;
    /**
     * a element
     * @private
     * @member {JQuery}
     */
    private readonly _aElement;
    /**
     * i element
     * @private
     * @member {JQuery}
     */
    private readonly _iElement;
    /**
     * p element
     * @private
     * @member {JQuery}
     */
    private readonly _pElement;
    /**
     * Name
     * @private
     * @member {string}
     */
    private _name;
    /**
     * Icon class
     * @private
     * @member {string}
     */
    private _iconClass;
    /**
     * Constructor
     * @param {SidebarMenu|SidebarMenuTree} sidebar
     * @param {boolean} isSubItem
     * @param {SidebarMenuItemOptions} opt
     */
    constructor(sidebar: SidebarMenu | SidebarMenuTree, isSubItem?: boolean, opt?: SidebarMenuItemOptions);
    /**
     * setSymbolColor
     * @param {string} acolor
     */
    setSymbolColor(acolor: string): void;
    /**
     * setActiv
     * @param {boolean} activ
     */
    setActiv(activ: boolean): void;
    /**
     * setMenuOpen — mark the item's treeview as open (AdminLTE 4 .menu-open)
     * @param {boolean} open
     */
    setMenuOpen(open: boolean): void;
    /**
     * setIconClass
     * @param {string} iconClass
     */
    setIconClass(iconClass: string): void;
    /**
     * setTitle
     * @param {ComponentContent} title
     */
    setTitle(title: ComponentContent): void;
    /**
     * setClick
     * @param {SidebarMenuItemClickFn} onClickFn
     */
    setClick(onClickFn: SidebarMenuItemClickFn): void;
    /**
     * Set the left indentation (in em) of the item's link, used to visually
     * nest deeper treeview levels so a sub-entry is recognisable at a glance.
     * @param {number} em
     */
    setIndent(em: number): void;
    /**
     * getLiElement
     * @returns {JQuery}
     */
    getLiElement(): JQuery;
    /**
     * getPElement
     * @returns {JQuery}
     */
    getPElement(): JQuery;
    /**
     * setName
     * @param {string} name
     */
    setName(name: string): void;
    /**
     * getName
     * @returns {string}
     */
    getName(): string;
}
