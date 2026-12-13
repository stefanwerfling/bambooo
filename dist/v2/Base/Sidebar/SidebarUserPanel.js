"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SidebarUserPanel = void 0;
const Widget_1 = require("../Widget");
/**
 * SidebarUserPanel
 */
class SidebarUserPanel extends Widget_1.Widget {
    /**
     * image
     * @protected
     * @member {string}
     */
    _image = '';
    /**
     * username
     * @protected
     * @member {string}
     */
    _username = '';
    /**
     * Constructor
     * @param {SidebarUserPanelOptions} opt
     */
    constructor(opt) {
        let options = {};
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
    setImage(url) {
        this._image = url;
        this.render();
    }
    /**
     * setUsername
     * @param {string} username
     */
    setUsername(username) {
        this._username = username;
        this.render();
    }
    /**
     * render
     */
    render() {
        this._element.empty();
        if (this._image !== '') {
            jQuery('<div class="image"/>')
                .append(jQuery('<img class="rounded-circle shadow-sm" alt="User Image"/>').attr('src', this._image))
                .appendTo(this._element);
        }
        jQuery('<div class="info"/>').append(jQuery('<a href="#" class="d-block"/>').text(this._username)).appendTo(this._element);
    }
    /**
     * setOnClickFn
     * @param {SidebarUserPanelClickFn} onClick
     */
    setOnClickFn(onClick) {
        this._element.off('click').on('click', () => {
            onClick();
        });
    }
}
exports.SidebarUserPanel = SidebarUserPanel;
