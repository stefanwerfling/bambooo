import {Component, ComponentContent} from '../../Component.js';
import {Widget, WidgetOptions} from '../../Widget.js';

/**
 * A time-label row that groups the items below it (e.g. a date).
 */
export type TimelineLabel = {

    /**
     * Discriminant.
     * @member {'label'}
     */
    kind: 'label';

    /**
     * Label text.
     * @member {string}
     */
    label: string;

    /**
     * Badge color class for the label (e.g. 'text-bg-danger'). Default:
     * 'text-bg-secondary'.
     * @member {string}
     */
    color?: string;
};

/**
 * A timeline item (icon + optional time/header/body/footer).
 */
export type TimelineItem = {

    /**
     * Discriminant (optional — the default).
     * @member {'item'}
     */
    kind?: 'item';

    /**
     * Icon classes (e.g. 'fas fa-envelope').
     * @member {string}
     */
    icon?: string;

    /**
     * Icon color class (e.g. 'text-bg-primary').
     * @member {string}
     */
    iconColor?: string;

    /**
     * Time text (rendered top-right).
     * @member {ComponentContent}
     */
    time?: ComponentContent;

    /**
     * Header content.
     * @member {ComponentContent}
     */
    header?: ComponentContent;

    /**
     * Body content.
     * @member {ComponentContent}
     */
    body?: ComponentContent;

    /**
     * Footer content (e.g. buttons).
     * @member {ComponentContent}
     */
    footer?: ComponentContent;
};

/**
 * A timeline entry: a time label or an item.
 */
export type TimelineEntry = TimelineLabel|TimelineItem;

/**
 * Timeline options
 */
export type TimelineOptions = WidgetOptions & {

    /**
     * Entries rendered top-to-bottom.
     * @member {TimelineEntry[]}
     */
    entries?: TimelineEntry[];
};

/**
 * Timeline — an AdminLTE vertical timeline: time-label rows grouping items that
 * each carry an icon and an optional time / header / body / footer.
 */
export class Timeline extends Widget {

    /**
     * Constructor
     * @param {TimelineOptions} opt
     */
    public constructor(opt?: TimelineOptions) {
        let options: TimelineOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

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
                } else {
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
    public addLabel(label: string, color: string = 'text-bg-secondary'): void {
        const row = jQuery('<div class="time-label"/>').appendTo(this._element);
        jQuery(`<span class="${color}"></span>`).text(label).appendTo(row);
    }

    /**
     * Append a timeline item.
     * @param {TimelineItem} item
     */
    public addItem(item: TimelineItem): void {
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
            Component.appendContentTo(jQuery('<span class="time"/>').appendTo(itemEl), item.time);
        }

        if (item.header !== undefined) {
            const headerClass = item.body === undefined ? 'timeline-header no-border' : 'timeline-header';
            Component.appendContentTo(jQuery(`<h3 class="${headerClass}"/>`).appendTo(itemEl), item.header);
        }

        if (item.body !== undefined) {
            Component.appendContentTo(jQuery('<div class="timeline-body"/>').appendTo(itemEl), item.body);
        }

        if (item.footer !== undefined) {
            Component.appendContentTo(jQuery('<div class="timeline-footer"/>').appendTo(itemEl), item.footer);
        }
    }

    /**
     * Remove all entries.
     */
    public clear(): void {
        this._element.empty();
    }

}
