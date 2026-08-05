"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageLoader = void 0;
const NavbarLinkButton_js_1 = require("./Base/Navbar/NavbarLinkButton.js");
const NavbarLinkFullsize_js_1 = require("./Base/Navbar/NavbarLinkFullsize.js");
const NavbarLinkLanguage_js_1 = require("./Base/Navbar/NavbarLinkLanguage.js");
const SidebarMenuBuilder_js_1 = require("./Base/Sidebar/SidebarMenuBuilder.js");
const Wrapper_js_1 = require("./Base/Wrapper.js");
const Lang_js_1 = require("./Lang/Lang.js");
/**
 * Page loader object
 */
class PageLoader {
    /**
     * Instance of IPageLoader
     * @private
     * @member {IPageLoader|null}
     */
    static _instance = null;
    /**
     * Return an instance from the page loader
     * @param {PageLoaderOptions} opt
     * @returns {IPageLoader}
     */
    static getInstance(opt) {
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
    _options;
    /**
     * Current loaded page object
     * @protected
     * @member {IBasePage|null}
     */
    _currentPage = null;
    /**
     * Whether the navbar was already built
     * @protected
     * @member {boolean}
     */
    _navbarBuilt = false;
    /**
     * Whether the user was already loaded
     * @protected
     * @member {boolean}
     */
    _userLoaded = false;
    /**
     * Page loader constructor
     * @param {PageLoaderOptions} opt
     */
    constructor(opt) {
        if (opt) {
            this._options = opt;
        }
        else {
            this._options = {
                wrapper: new Wrapper_js_1.Wrapper()
            };
        }
        if (!this._options.wrapper) {
            this._options.wrapper = new Wrapper_js_1.Wrapper();
        }
        if (this._options.lang) {
            Lang_js_1.Lang.init(this._options.lang.list);
        }
    }
    /**
     * Return the wrapper
     * @returns {IWrapper}
     */
    getWrapper() {
        if (!this._options.wrapper) {
            this._options.wrapper = new Wrapper_js_1.Wrapper();
        }
        return this._options.wrapper;
    }
    /**
     * Build the navbar (language dropdown, fullscreen toggle, logout). Runs once.
     * @protected
     * @returns {Promise<void>}
     */
    async _loadNavBar() {
        if (this._navbarBuilt) {
            return;
        }
        const navbar = this.getWrapper().getNavbar();
        if (!navbar) {
            return;
        }
        const right = navbar.getRightNavbar();
        if (this._options.lang) {
            const langLink = new NavbarLinkLanguage_js_1.NavbarLinkLanguage(right);
            const changeLang = (lang) => {
                Lang_js_1.Lang.setStoreLangSelect(lang.getCountryCode());
                Lang_js_1.Lang.i().setCurrentLang(lang);
                Lang_js_1.Lang.i().lAll();
            };
            for (const lang of this._options.lang.list) {
                langLink.addLang(lang, changeLang);
            }
            const selected = Lang_js_1.Lang.getStoreLangSelect() ?? this._options.lang.default;
            // triggerClick=true so the stored language is actually applied
            // (setCurrentLang + lAll), not just highlighted on the flag.
            langLink.setActiv(selected, true);
        }
        if (this._options.navbar?.fullsize) {
            // eslint-disable-next-line no-new
            new NavbarLinkFullsize_js_1.NavbarLinkFullsize(right);
        }
        const logout = this._options.navbar?.logout;
        if (logout) {
            // eslint-disable-next-line no-new
            new NavbarLinkButton_js_1.NavbarLinkButton(right, 'fa-sign-out-alt', () => {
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
    async _loadUser() {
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
    async _loadSidemenu(page) {
        const mainSidebar = this.getWrapper().getMainSidebar();
        if (!mainSidebar) {
            return;
        }
        const menu = mainSidebar.getSidebar().getMenu();
        if (!menu) {
            return;
        }
        menu.clear();
        await SidebarMenuBuilder_js_1.SidebarMenuBuilder.build(menu, this._options.menu ?? [], {
            access: this._options.access,
            onNavigate: (entry) => {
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
    async load(page) {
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
            Lang_js_1.Lang.i().lAll();
        }
        catch (e) {
            console.error(e);
        }
        return true;
    }
}
exports.PageLoader = PageLoader;
