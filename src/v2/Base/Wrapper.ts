import {ContentWrapper} from './ContentWrapper';
import {IWrapper} from './IWrapper';
import {MainSidebar} from './MainSidebar';
import {Navbar} from './Navbar/Navbar';
import {Preloader} from './Preloader';
import {Widget, WidgetOptions} from './Widget';

/**
 * Wrapper options
 */
export type WrapperOptions = WidgetOptions & {
    preloader?: Preloader;
    navbar?: Navbar;
    mainsidebar?: MainSidebar;
};

/**
 * Wrapper object for AdminLTE
 */
export class Wrapper extends Widget implements IWrapper {

    /**
     * content wrapper element
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    protected _contentWrapperEl: JQuery<HTMLDivElement>;

    /**
     * content wrapper object
     * @protected
     * @member {ContentWrapper|null}
     */
    protected _contentWrapper: ContentWrapper|null = null;

    /**
     * Constructor
     * @param {WrapperOptions} opt
     */
    public constructor(opt?: WrapperOptions) {
        let options: WrapperOptions = {};

        if (opt) {
            options = opt;
        }

        if (!options.element) {
            options.element = jQuery('.app-wrapper');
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
            preloader = new Preloader();
        }

        let navbar = options.navbar;

        if (!navbar) {
            navbar = new Navbar();
        }

        let mainsidebar = options.mainsidebar;

        if (!mainsidebar) {
            mainsidebar = new MainSidebar();
        }

        const contentWrapperEl = jQuery('<main class="app-main"/>') as JQuery<HTMLDivElement>;

        childrens = [preloader, navbar, mainsidebar, contentWrapperEl, ...childrens];

        options.children = childrens;

        super(options);

        this._contentWrapperEl = contentWrapperEl;
    }

    /**
     * Return the content wrapper (created lazily)
     * @returns {ContentWrapper}
     */
    public getContentWrapper(): ContentWrapper {
        if (this._contentWrapper === null) {
            this._contentWrapper = new ContentWrapper(this._contentWrapperEl);
        }

        return this._contentWrapper;
    }

    /**
     * Return a preloader
     * @returns {Preloader|null}
     */
    public getPreloader(): Preloader|null {
        for (const child of this._children) {
            if (child instanceof Preloader) {
                return child;
            }
        }

        return null;
    }

    /**
     * Return a navbar
     * @returns {Navbar|null}
     */
    public getNavbar(): Navbar|null {
        for (const child of this._children) {
            if (child instanceof Navbar) {
                return child;
            }
        }

        return null;
    }

    /**
     * Return the main Sidebar
     * @returns {MainSidebar|null}
     */
    public getMainSidebar(): MainSidebar|null {
        for (const child of this._children) {
            if (child instanceof MainSidebar) {
                return child;
            }
        }

        return null;
    }
}