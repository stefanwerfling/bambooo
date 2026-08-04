"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Icon = exports.IconFa = void 0;
const Widget_1 = require("../../Widget");
/**
 * IconFa
 */
var IconFa;
(function (IconFa) {
    IconFa["edit"] = "fa fa-edit";
    IconFa["add"] = "fa fa-plus";
    IconFa["trash"] = "fa fa-trash";
    IconFa["copy"] = "fa fa-copy";
    IconFa["sync"] = "fa fa-sync";
    IconFa["bars"] = "fas fa-bars";
    IconFa["ban"] = "icon fas fa-ban";
    IconFa["info"] = "icon fas fa-info";
    IconFa["alert"] = "icon fas fa-exclamation-triangle";
    IconFa["success"] = "icon fas fa-check";
    IconFa["hockeypuck"] = "fa fa-hockey-puck";
    IconFa["ethernet"] = "fa fa-ethernet";
    IconFa["certificate"] = "fa-file-certificate";
    IconFa["share"] = "fa fa-share";
    IconFa["lock"] = "fa fa-lock";
    IconFa["calendar"] = "fa fa-calendar";
    IconFa["clock"] = "far fa-clock";
    IconFa["external_link"] = "fa fa-external-link-alt";
    IconFa["book"] = "fa fa-book";
    IconFa["redo"] = "fa fa-redo-alt";
    IconFa["paperclip"] = "fas fa-paperclip";
    IconFa["camera"] = "fas fa-camera";
})(IconFa || (exports.IconFa = IconFa = {}));
/**
 * Icon object
 */
class Icon extends Widget_1.Widget {
    /**
     * Constructor
     * @param {IconOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<i/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const classes = [];
        if (options.symbol !== undefined) {
            classes.push(options.symbol);
        }
        options.class = classes.concat(options.class);
        super(options);
    }
}
exports.Icon = Icon;
