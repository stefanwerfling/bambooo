import {IWrapper} from './Base/IWrapper.js';
import {NavbarLinkButton} from './Base/Navbar/NavbarLinkButton.js';
import {NavbarLinkFullsize} from './Base/Navbar/NavbarLinkFullsize.js';
import {ChangeLangClickFn, NavbarLinkLanguage} from './Base/Navbar/NavbarLinkLanguage.js';
import {PageSideMenuEntry} from './Base/Sidebar/PageSideMenuEntry.js';
import {SidebarMenuBuilder} from './Base/Sidebar/SidebarMenuBuilder.js';
import {Wrapper} from './Base/Wrapper.js';
import {IBasePage} from './IBasePage.js';
import {IPageLoader} from './IPageLoader.js';
import {ILang} from './Lang/ILang.js';
import {Lang} from './Lang/Lang.js';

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
    access?: (right?: string) => boolean|Promise<boolean>;
    wrapper?: IWrapper;
};

/**
 * Page loader object
 */
export class PageLoader implements IPageLoader {

    /**
     * Instance of IPageLoader
     * @private
     * @member {IPageLoader|null}
     */
    private static _instance: IPageLoader|null = null;

    /**
     * Return an instance from the page loader
     * @param {PageLoaderOptions} opt
     * @returns {IPageLoader}
     */
    public static getInstance(opt?: PageLoaderOptions): IPageLoader {
        if (PageLoader._instance === null) {
            PageLoader._instance = new PageLoader(opt);
        }

        return PageLoader._instance;
    }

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
    protected _currentPage: IBasePage|null = null;

    /**
     * Whether the navbar was already built
     * @protected
     * @member {boolean}
     */
    protected _navbarBuilt: boolean = false;

    /**
     * Whether the user was already loaded
     * @protected
     * @member {boolean}
     */
    protected _userLoaded: boolean = false;

    /**
     * Page loader constructor
     * @param {PageLoaderOptions} opt
     */
    private constructor(opt?: PageLoaderOptions) {
        if (opt) {
            this._options = opt;
        } else {
            this._options = {
                wrapper: new Wrapper()
            };
        }

        if (!this._options.wrapper) {
            this._options.wrapper = new Wrapper();
        }

        if (this._options.lang) {
            Lang.init(this._options.lang.list);
        }
    }

    /**
     * Return the wrapper
     * @returns {IWrapper}
     */
    public getWrapper(): IWrapper {
        if (!this._options.wrapper) {
            this._options.wrapper = new Wrapper();
        }

        return this._options.wrapper;
    }

    /**
     * Build the navbar (language dropdown, fullscreen toggle, logout). Runs once.
     * @protected
     * @returns {Promise<void>}
     */
    protected async _loadNavBar(): Promise<void> {
        if (this._navbarBuilt) {
            return;
        }

        const navbar = this.getWrapper().getNavbar();

        if (!navbar) {
            return;
        }

        const right = navbar.getRightNavbar();

        if (this._options.lang) {
            const langLink = new NavbarLinkLanguage(right);

            const changeLang: ChangeLangClickFn = (lang): void => {
                Lang.setStoreLangSelect(lang.getCountryCode());
                Lang.i().setCurrentLang(lang);
                Lang.i().lAll();
            };

            for (const lang of this._options.lang.list) {
                langLink.addLang(lang, changeLang);
            }

            const selected = Lang.getStoreLangSelect() ?? this._options.lang.default;
            // triggerClick=true so the stored language is actually applied
            // (setCurrentLang + lAll), not just highlighted on the flag.
            langLink.setActiv(selected, true);
        }

        if (this._options.navbar?.fullsize) {
            // eslint-disable-next-line no-new
            new NavbarLinkFullsize(right);
        }

        const logout = this._options.navbar?.logout;

        if (logout) {
            // eslint-disable-next-line no-new
            new NavbarLinkButton(right, 'fa-sign-out-alt', (): void => {
                logout(this);
            });
        }

        this._navbarBuilt = true;
    }

    /**
     * Load the user (delegated to the injected user.onload callback). Runs once.
     * @protected
     * @returns {Promise<void>}
     */
    protected async _loadUser(): Promise<void> {
        if (this._userLoaded) {
            return;
        }

        if (this._options.user?.onload) {
            this._options.user.onload(this);
        }

        this._userLoaded = true;
    }

    /**
     * (Re)build the sidebar menu from the declarative menu list, marking the
     * current page active.
     * @param {IBasePage} page
     * @protected
     * @returns {Promise<void>}
     */
    protected async _loadSidemenu(page: IBasePage): Promise<void> {
        const mainSidebar = this.getWrapper().getMainSidebar();

        if (!mainSidebar) {
            return;
        }

        const menu = mainSidebar.getSidebar().getMenu();

        if (!menu) {
            return;
        }

        menu.clear();

        await SidebarMenuBuilder.build(menu, this._options.menu ?? [], {
            access: this._options.access,
            onNavigate: (entry): void => {
                if (entry.ref) {
                    this.load(new entry.ref()).then();
                }
            },
            activeName: page.getName()
        });
    }

    /**
     * Load a page
     * @param {IBasePage} page
     * @returns {Promise<boolean>}
     */
    public async load(page: IBasePage): Promise<boolean> {
        const preloader = this.getWrapper().getPreloader();

        if (preloader && this._options.logo) {
            preloader.setImage(this._options.logo, this._options.title);
        }

        try {
            if (this._currentPage) {
                await this._currentPage.unloadContent();
            }

            // The shell has a single shared content area — clear the previous
            // page's content + header title before the next page renders (so
            // pages don't overlap and a stale title doesn't linger). Done
            // before setPageLoader so a title buffered in the page constructor
            // (flushed by setPageLoader) still survives.
            const contentWrapper = this.getWrapper().getContentWrapper();
            contentWrapper.getContent().empty();
            contentWrapper.getContentHeader().setTitle('');

            page.setPageLoader(this);

            await this._loadNavBar();
            await this._loadUser();
            await this._loadSidemenu(page);

            // Drop the previous page's navbar action buttons before the new
            // page (re)adds its own in loadContent.
            this.getWrapper().getNavbar()?.clearPageActions();

            await page.loadContent();

            if (preloader) {
                preloader.readyLoad();
            }

            this._currentPage = page;

            Lang.i().lAll();
        } catch (e) {
            console.error(e);
        }

        return true;
    }

}
