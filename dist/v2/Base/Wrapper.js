"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Wrapper = void 0;
const ContentWrapper_1 = require("./ContentWrapper");
const MainSidebar_1 = require("./MainSidebar");
const Navbar_1 = require("./Navbar/Navbar");
const Preloader_1 = require("./Preloader");
const Widget_1 = require("./Widget");
/**
 * Wrapper object for AdminLTE
 */
class Wrapper extends Widget_1.Widget {
    /**
     * content wrapper element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _contentWrapperEl;
    /**
     * content wrapper object
     * @protected
     * @member {ContentWrapper|null}
     */
    _contentWrapper = null;
    /**
     * Constructor
     * @param {WrapperOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        if (!options.element) {
            options.element = jQuery('.wrapper');
        }
        if (options.element.length === 0) {
            throw Error('Wrapper element not found!');
        }
        options.emptyElement = true;
        let childrens = options.children;
        if (!childrens) {
            childrens = [];
        }
        let preloader = options.preloader;
        if (!preloader) {
            preloader = new Preloader_1.Preloader();
        }
        let navbar = options.navbar;
        if (!navbar) {
            navbar = new Navbar_1.Navbar();
        }
        let mainsidebar = options.mainsidebar;
        if (!mainsidebar) {
            mainsidebar = new MainSidebar_1.MainSidebar();
        }
        const contentWrapperEl = jQuery('<div class="content-wrapper"/>');
        childrens = [preloader, navbar, mainsidebar, contentWrapperEl, ...childrens];
        options.children = childrens;
        super(options);
        this._contentWrapperEl = contentWrapperEl;
    }
    /**
     * Return the content wrapper (created lazily)
     * @returns {ContentWrapper}
     */
    getContentWrapper() {
        if (this._contentWrapper === null) {
            this._contentWrapper = new ContentWrapper_1.ContentWrapper(this._contentWrapperEl);
        }
        return this._contentWrapper;
    }
    /**
     * Return a preloader
     * @returns {Preloader|null}
     */
    getPreloader() {
        for (const child of this._children) {
            if (child instanceof Preloader_1.Preloader) {
                return child;
            }
        }
        return null;
    }
    /**
     * Return a navbar
     * @returns {Navbar|null}
     */
    getNavbar() {
        for (const child of this._children) {
            if (child instanceof Navbar_1.Navbar) {
                return child;
            }
        }
        return null;
    }
    /**
     * Return the main Sidebar
     * @returns {MainSidebar|null}
     */
    getMainSidebar() {
        for (const child of this._children) {
            if (child instanceof MainSidebar_1.MainSidebar) {
                return child;
            }
        }
        return null;
    }
}
exports.Wrapper = Wrapper;
