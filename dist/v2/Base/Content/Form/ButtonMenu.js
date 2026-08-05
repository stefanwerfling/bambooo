"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonMenu = exports.ButtonMenuPosition = void 0;
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
const ButtonClass_1 = require("../Button/ButtonClass");
const Icon_1 = require("../Icon/Icon");
/**
 * ButtonMenuPosition
 */
var ButtonMenuPosition;
(function (ButtonMenuPosition) {
    ButtonMenuPosition["none"] = "unset";
    ButtonMenuPosition["relative"] = "relative";
})(ButtonMenuPosition || (exports.ButtonMenuPosition = ButtonMenuPosition = {}));
/**
 * ButtonMenu object (a button that opens a Bootstrap 5 dropdown menu)
 */
class ButtonMenu extends Widget_1.Widget {
    /**
     * toggle button
     * @protected
     * @member {JQuery<HTMLButtonElement>}
     */
    _button;
    /**
     * drop down menu
     * @protected
     * @member {JQuery<HTMLDivElement>}
     */
    _dropDownMenu;
    /**
     * Constructor
     * @param {ButtonMenuOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div class="btn-group"/>');
        super(options);
        const position = options.position ?? ButtonMenuPosition.relative;
        this._element.css('position', `${position}`);
        const btnClass = options.btnClass ?? ButtonClass_1.ButtonClass.default;
        const shape = options.shape ?? '';
        // Bootstrap 5 dropdown toggle
        this._button = jQuery(`<button type="button" class="btn ${btnClass} ${shape} dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"></button>`).appendTo(this._element);
        if (options.icon !== undefined) {
            new Icon_1.Icon({ symbol: options.icon }).appendTo(this._button);
        }
        if (options.title !== undefined) {
            Component_1.Component.appendContentTo(this._button, options.title);
        }
        this._dropDownMenu = jQuery('<div class="dropdown-menu"/>').appendTo(this._element);
        if (options.positionRight) {
            // Bootstrap 5: dropdown-menu-end (was dropdown-menu-right)
            this._dropDownMenu.addClass('dropdown-menu-end');
        }
        if (options.items !== undefined) {
            for (const item of options.items) {
                if (item.divider) {
                    this.addDivider();
                }
                else if (item.title !== undefined && item.click !== undefined) {
                    this.addMenuItem(item.title, item.click, item.icon);
                }
            }
        }
    }
    /**
     * addMenuItem
     * @param {ComponentContent} title
     * @param {ButtonClickFn} clickFn
     * @param {IconFa|string} icon
     */
    addMenuItem(title, clickFn, icon) {
        const item = jQuery('<a class="dropdown-item" href="#"/>').appendTo(this._dropDownMenu);
        if (icon !== undefined) {
            new Icon_1.Icon({ symbol: icon }).appendTo(item);
            item.append('&nbsp;&nbsp;');
        }
        const textSpan = jQuery('<span></span>').appendTo(item);
        Component_1.Component.appendContentTo(textSpan, title);
        item.on('click', (event) => {
            clickFn();
            event.preventDefault();
        });
    }
    /**
     * addDivider
     */
    addDivider() {
        jQuery('<div class="dropdown-divider"/>').appendTo(this._dropDownMenu);
    }
    /**
     * getButtonElement
     * @returns {JQuery<HTMLButtonElement>}
     */
    getButtonElement() {
        return this._button;
    }
}
exports.ButtonMenu = ButtonMenu;
