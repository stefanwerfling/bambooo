import { IWrapper } from './Base/IWrapper.js';
import { PageSideMenuEntry } from './Base/Sidebar/PageSideMenuEntry.js';
import { IBasePage } from './IBasePage.js';
import { IPageLoader } from './IPageLoader.js';
import { ILang } from './Lang/ILang.js';
/**
 * Page loader on event
 */
export type PageLoaderOnEvent = (pl: IPageLoader) => void;
/**
 * Page loader options
 */
export type PageLoaderOptions = {
    title?: string;
    logo?: string;
    lang?: {
        default: string;
        list: ILang[];
    };
    user?: {
        onload?: PageLoaderOnEvent;
    };
    navbar?: {
        fullsize?: boolean;
        logout?: PageLoaderOnEvent;
    };
    menu?: PageSideMenuEntry<new () => IBasePage>[];
    access?: (right?: string) => boolean | Promise<boolean>;
    wrapper?: IWrapper;
};
/**
 * Page loader object
 */
export declare class PageLoader implements IPageLoader {
    /**
     * Instance of IPageLoader
     * @private
     * @member {IPageLoader|null}
     */
    private static _instance;
    /**
     * Return an instance from the page loader
     * @param {PageLoaderOptions} opt
     * @returns {IPageLoader}
     */
    static getInstance(opt?: PageLoaderOptions): IPageLoader;
    /**
     * Options
     * @protected
     * @member {PageLoaderOptions}
     */
    protected _options: PageLoaderOptions;
    /**
     * Current loaded page object
     * @protected
     * @member {IBasePage|null}
     */
    protected _currentPage: IBasePage | null;
    /**
     * Whether the navbar was already built
     * @protected
     * @member {boolean}
     */
    protected _navbarBuilt: boolean;
    /**
     * Whether the user was already loaded
     * @protected
     * @member {boolean}
     */
    protected _userLoaded: boolean;
    /**
     * Page loader constructor
     * @param {PageLoaderOptions} opt
     */
    private constructor();
    /**
     * Return the wrapper
     * @returns {IWrapper}
     */
    getWrapper(): IWrapper;
    /**
     * Build the navbar (language dropdown, fullscreen toggle, logout). Runs once.
     * @protected
     * @returns {Promise<void>}
     */
    protected _loadNavBar(): Promise<void>;
    /**
     * Load the user (delegated to the injected user.onload callback). Runs once.
     * @protected
     * @returns {Promise<void>}
     */
    protected _loadUser(): Promise<void>;
    /**
     * (Re)build the sidebar menu from the declarative menu list, marking the
     * current page active.
     * @param {IBasePage} page
     * @protected
     * @returns {Promise<void>}
     */
    protected _loadSidemenu(page: IBasePage): Promise<void>;
    /**
     * Load a page
     * @param {IBasePage} page
     * @returns {Promise<boolean>}
     */
    load(page: IBasePage): Promise<boolean>;
}
