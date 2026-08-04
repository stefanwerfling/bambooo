"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControlSidebar = void 0;
/**
 * ControlSidebar (adopts the AdminLTE .control-sidebar)
 */
class ControlSidebar {
    /**
     * element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * Constructor
     * @param {JQuery} element
     */
    constructor(element) {
        if (element) {
            this._element = element;
        }
        else {
            this._element = jQuery('.control-sidebar');
        }
        if (this._element.length === 0) {
            throw Error('control sidebar element not found!');
        }
    }
    /**
     * getElement
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
}
exports.ControlSidebar = ControlSidebar;
