import {Widget, WidgetOptions} from '../Widget';
import {UtilHtml} from '../../../Core/Utils/UtilHtml.js';

/**
 * SidebarUserPanelClickFn
 */
export type SidebarUserPanelClickFn = () => void;

/**
 * SidebarUserPanel options
 */
export type SidebarUserPanelOptions = WidgetOptions & {
    image?: string;
    username?: string;

    /**
     * On click callback
     * @member {SidebarUserPanelClickFn}
     */
    onClick?: SidebarUserPanelClickFn;
};

/**
 * SidebarUserPanel
 */
export class SidebarUserPanel extends Widget {

    /**
     * image
     * @protected
     * @member {string}
     */
    protected _image: string = '';

    /**
     * username
     * @protected
     * @member {string}
     */
    protected _username: string = '';

    /**
     * Constructor
     * @param {SidebarUserPanelOptions} opt
     */
    public constructor(opt?: SidebarUserPanelOptions) {
        let options: SidebarUserPanelOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<div/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['user-panel', 'p-3', 'd-flex', 'align-items-center'].concat(options.class);

        super(options);

        if (options.image !== undefined) {
            this._image = options.image;
        }

        if (options.username !== undefined) {
            this._username = options.username;
        }

        this.render();

        if (options.onClick !== undefined) {
            this.setOnClickFn(options.onClick);
        }
    }

    /**
     * setImage
     * @param {string} url
     */
    public setImage(url: string): void {
        this._image = url;
        this.render();
    }

    /**
     * setUsername
     * @param {string} username
     */
    public setUsername(username: string): void {
        this._username = username;
        this.render();
    }

    /**
     * render
     */
    public render(): void {
        this._element.empty();

        if (this._image !== '') {
            this._element.append(`<div class="image"><img src="${UtilHtml.escape(this._image)}" class="rounded-circle shadow-sm" alt="User Image"></div>`);
        }

        this._element.append(`<div class="info"><a href="#" class="d-block">${UtilHtml.escape(this._username)}</a></div>`);
    }

    /**
     * setOnClickFn
     * @param {SidebarUserPanelClickFn} onClick
     */
    public setOnClickFn(onClick: SidebarUserPanelClickFn): void {
        this._element.off('click').on('click', (): void => {
            onClick();
        });
    }

}
