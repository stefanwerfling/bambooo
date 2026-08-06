import { ComponentContent } from '../../Component.js';
import { Widget, WidgetOptions } from '../../Widget.js';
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
export type TimelineEntry = TimelineLabel | TimelineItem;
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
export declare class Timeline extends Widget {
    /**
     * Constructor
     * @param {TimelineOptions} opt
     */
    constructor(opt?: TimelineOptions);
    /**
     * Append a time-label row.
     * @param {string} label
     * @param {string} color
     */
    addLabel(label: string, color?: string): void;
    /**
     * Append a timeline item.
     * @param {TimelineItem} item
     */
    addItem(item: TimelineItem): void;
    /**
     * Remove all entries.
     */
    clear(): void;
}
