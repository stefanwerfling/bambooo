"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Timeline = void 0;
const Component_js_1 = require("../../Component.js");
const Widget_js_1 = require("../../Widget.js");
/**
 * Timeline — an AdminLTE vertical timeline: time-label rows grouping items that
 * each carry an icon and an optional time / header / body / footer.
 */
class Timeline extends Widget_js_1.Widget {
    /**
     * Constructor
     * @param {TimelineOptions} opt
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
        options.class = ['timeline'].concat(options.class);
        super(options);
        if (options.entries !== undefined) {
            for (const entry of options.entries) {
                if (entry.kind === 'label') {
                    this.addLabel(entry.label, entry.color);
                }
                else {
                    this.addItem(entry);
                }
            }
        }
    }
    /**
     * Append a time-label row.
     * @param {string} label
     * @param {string} color
     */
    addLabel(label, color = 'text-bg-secondary') {
        const row = jQuery('<div class="time-label"/>').appendTo(this._element);
        jQuery(`<span class="${color}"></span>`).text(label).appendTo(row);
    }
    /**
     * Append a timeline item.
     * @param {TimelineItem} item
     */
    addItem(item) {
        const wrapper = jQuery('<div/>').appendTo(this._element);
        const iconClasses = ['timeline-icon'];
        if (item.icon) {
            iconClasses.push(item.icon);
        }
        if (item.iconColor) {
            iconClasses.push(item.iconColor);
        }
        jQuery(`<i class="${iconClasses.join(' ')}"></i>`).appendTo(wrapper);
        const itemEl = jQuery('<div class="timeline-item"/>').appendTo(wrapper);
        if (item.time !== undefined) {
            Component_js_1.Component.appendContentTo(jQuery('<span class="time"/>').appendTo(itemEl), item.time);
        }
        if (item.header !== undefined) {
            const headerClass = item.body === undefined ? 'timeline-header no-border' : 'timeline-header';
            Component_js_1.Component.appendContentTo(jQuery(`<h3 class="${headerClass}"/>`).appendTo(itemEl), item.header);
        }
        if (item.body !== undefined) {
            Component_js_1.Component.appendContentTo(jQuery('<div class="timeline-body"/>').appendTo(itemEl), item.body);
        }
        if (item.footer !== undefined) {
            Component_js_1.Component.appendContentTo(jQuery('<div class="timeline-footer"/>').appendTo(itemEl), item.footer);
        }
    }
    /**
     * Remove all entries.
     */
    clear() {
        this._element.empty();
    }
}
exports.Timeline = Timeline;
