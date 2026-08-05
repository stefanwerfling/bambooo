import { Widget, WidgetOptions } from '../Widget';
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
export declare class SidebarUserPanel extends Widget {
    /**
     * image
     * @protected
     * @member {string}
     */
    protected _image: string;
    /**
     * username
     * @protected
     * @member {string}
     */
    protected _username: string;
    /**
     * Constructor
     * @param {SidebarUserPanelOptions} opt
     */
    constructor(opt?: SidebarUserPanelOptions);
    /**
     * setImage
     * @param {string} url
     */
    setImage(url: string): void;
    /**
     * setUsername
     * @param {string} username
     */
    setUsername(username: string): void;
    /**
     * render
     */
    render(): void;
    /**
     * setOnClickFn
     * @param {SidebarUserPanelClickFn} onClick
     */
    setOnClickFn(onClick: SidebarUserPanelClickFn): void;
}
