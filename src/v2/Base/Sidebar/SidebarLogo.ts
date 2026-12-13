import {Widget, WidgetOptions} from '../Widget';

/**
 * Type sidebare logo option title: text (not HTML), class = space separated class names
 */
export type SidebarLogoOptionTitle = {
    text: string;
    class?: string;
};

/**
 * Type sidebare logo option image
 */
export type SidebarLogoOptionImage = {
    src: string;
    class?: string[];
    alt?: string;
    style?: JQuery.PlainObject<string | number | ((this: HTMLElement, index: number, value: string) => string | number | void | undefined)>;
};

/**
 * Type Sidebar logo options
 */
export type SidebarLogoOptions = WidgetOptions & {
    title?: SidebarLogoOptionTitle;
    image?: SidebarLogoOptionImage;
}

/**
 * Sidebar logo
 */
export class SidebarLogo extends Widget {

    /**
     * Constructor
     * @param {SidebarLogoOptions} opt
     */
    public constructor(opt?: SidebarLogoOptions) {
        let options: SidebarLogoOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<div class="sidebar-brand"/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        super(options);

        const link = jQuery('<a href="#" class="brand-link"/>').appendTo(this._element);

        if (options.image) {
            link.append(this._createChildImage(options.image));
        }

        if (options.title) {
            link.append(this._createChildTitle(options.title));
        }
    }

    /**
     * create a child image object
     * @param {SidebarLogoOptionImage} option
     * @protected
     */
    protected _createChildImage(option: SidebarLogoOptionImage): JQuery {
        const img = jQuery('<img>');

        img.attr('src', option.src);

        if (option.alt) {
            img.attr('alt', option.alt);
        }

        img.addClass('brand-image opacity-75 shadow');

        if (option.class) {
            for (const aClass of option.class) {
                img.addClass(aClass);
            }
        }

        if (option.style) {
            img.css(option.style);
        } else {
            img.css({
                'opacity': '.8'
            });
        }

        return img;
    }

    /**
     * create the child title object
     * @param {SidebarLogoOptionTitle} option
     * @returns {JQuery}
     * @protected
     */
    protected _createChildTitle(option: SidebarLogoOptionTitle): JQuery {
        const span = jQuery('<span class="brand-text fw-light" />');

        span.text(option.text);

        if (option.class) {
            // one string with space separated classes
            span.addClass(option.class);
        }

        return span;
    }

}