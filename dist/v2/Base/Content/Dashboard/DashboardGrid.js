"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardGrid = exports.DashboardSize = void 0;
const Lang_1 = require("../../../Lang/Lang");
const Component_1 = require("../../Component");
const Widget_1 = require("../../Widget");
/**
 * Size of a cell: S = a quarter, M = half, L = full width (on large screens)
 */
var DashboardSize;
(function (DashboardSize) {
    DashboardSize["S"] = "S";
    DashboardSize["M"] = "M";
    DashboardSize["L"] = "L";
})(DashboardSize || (exports.DashboardSize = DashboardSize = {}));
/**
 * DashboardGrid - responsive 12 column CSS grid of cells (S 3, M 6, L 12 columns; tablets S 6 / M 12, phones 12). In
 * edit mode each cell gets a bar: drag handle, move earlier / later, size S / M / L; changes are reported as a
 * layout (order + sizes) the app persists, and applied again with setLayout().
 */
class DashboardGrid extends Widget_1.Widget {
    /**
     * columns per size on large screens
     */
    static SPAN = { S: 3, M: 6, L: 12 };
    /**
     * style element id
     */
    static STYLE_ID = 'bambooo-dashboard-grid-style';
    /**
     * cells by id
     * @protected
     * @member {Map<string, JQuery>}
     */
    _cells = new Map();
    /**
     * edit mode
     * @protected
     * @member {boolean}
     */
    _editable = false;
    /**
     * change callback
     * @protected
     * @member {DashboardLayoutChangeFn|null}
     */
    _onChange;
    /**
     * cell being dragged
     * @protected
     * @member {JQuery|null}
     */
    _dragged = null;
    /**
     * Constructor
     * @param {DashboardGridOptions} opt
     */
    constructor(opt) {
        const options = opt ?? {};
        options.element = jQuery('<div/>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        options.class = ['bambooo-dashboard-grid'].concat(options.class);
        super(options);
        DashboardGrid._installStyle();
        this._onChange = options.onLayoutChange ?? null;
        for (const item of options.items ?? []) {
            this.addItem(item);
        }
        this.setEditable(options.editable === true);
    }
    /**
     * Add a cell
     * @param {DashboardGridItem} item
     */
    addItem(item) {
        this._cells.get(item.id)?.remove();
        const cell = jQuery('<div class="bambooo-dashboard-cell" />').attr('data-id', item.id);
        const bar = jQuery('<div class="bambooo-dashboard-bar d-flex align-items-center gap-1 small mb-1" />').appendTo(cell);
        const handle = jQuery('<span class="bambooo-dashboard-handle text-body-secondary px-1" draggable="true" />')
            .attr('title', Lang_1.Lang.t('Drag to move'))
            .append(jQuery('<i class="fa-solid fa-grip-vertical" aria-hidden="true" />'))
            .appendTo(bar);
        jQuery('<span class="text-truncate flex-grow-1 text-body-secondary" />').text(item.title ?? item.id).appendTo(bar);
        const tool = (icon, title, fn) => jQuery('<button type="button" class="btn btn-sm btn-link p-0 px-1" />')
            .attr('title', title)
            .append(jQuery('<i aria-hidden="true" />').addClass(icon))
            .on('click', (e) => {
            e.preventDefault();
            fn();
        })
            .appendTo(bar);
        tool('fa-solid fa-arrow-left', Lang_1.Lang.t('Move earlier'), () => {
            this.move(item.id, -1);
        }).attr('data-move', '-1');
        tool('fa-solid fa-arrow-right', Lang_1.Lang.t('Move later'), () => {
            this.move(item.id, 1);
        }).attr('data-move', '1');
        const sizes = jQuery('<div class="btn-group btn-group-sm ms-1" role="group" />').appendTo(bar);
        for (const size of Object.values(DashboardSize)) {
            jQuery('<button type="button" class="btn btn-outline-secondary py-0 px-2" />')
                .text(size)
                .attr('data-size', size)
                .attr('title', Lang_1.Lang.t(`Size ${size}`))
                .on('click', () => {
                this.setSize(item.id, size);
                this._emit();
            })
                .appendTo(sizes);
        }
        const body = jQuery('<div class="bambooo-dashboard-body" />').appendTo(cell);
        body.append(item.content instanceof Component_1.Component ? item.content.getElement() : item.content);
        handle.on('dragstart', (e) => {
            this._dragged = cell;
            cell.addClass('opacity-50');
            e.originalEvent?.dataTransfer?.setData('text/plain', item.id);
            if (e.originalEvent?.dataTransfer) {
                e.originalEvent.dataTransfer.effectAllowed = 'move';
                e.originalEvent.dataTransfer.setDragImage(cell.get(0), 10, 10);
            }
        });
        handle.on('dragend', () => {
            cell.removeClass('opacity-50');
            this._dragged = null;
        });
        cell.on('dragover', (e) => {
            if (this._dragged === null || this._dragged.is(cell)) {
                return;
            }
            e.preventDefault();
            const rect = cell.get(0).getBoundingClientRect();
            const before = (e.originalEvent?.clientX ?? 0) < rect.left + rect.width / 2;
            if (before) {
                this._dragged.insertBefore(cell);
            }
            else {
                this._dragged.insertAfter(cell);
            }
        });
        cell.on('drop', (e) => {
            e.preventDefault();
            this._emit();
        });
        this._cells.set(item.id, cell);
        this.setSize(item.id, item.size ?? DashboardSize.M);
        cell.appendTo(this._element);
    }
    /**
     * Remove a cell
     * @param {string} id
     */
    removeItem(id) {
        this._cells.get(id)?.remove();
        this._cells.delete(id);
    }
    /**
     * Set the size of a cell
     * @param {string} id
     * @param {DashboardSize} size
     */
    setSize(id, size) {
        const cell = this._cells.get(id);
        if (cell === undefined || DashboardGrid.SPAN[size] === undefined) {
            return;
        }
        cell.attr('data-size', size);
        cell.find('.bambooo-dashboard-bar [data-size]').each((_i, el) => {
            jQuery(el).toggleClass('active', jQuery(el).attr('data-size') === size);
        });
    }
    /**
     * Move a cell by a step (-1 earlier, 1 later) and report the layout
     * @param {string} id
     * @param {number} step
     */
    move(id, step) {
        const cell = this._cells.get(id);
        if (cell === undefined) {
            return;
        }
        if (step < 0 && cell.prev().length > 0) {
            cell.insertBefore(cell.prev());
        }
        else if (step > 0 && cell.next().length > 0) {
            cell.insertAfter(cell.next());
        }
        else {
            return;
        }
        this._emit();
    }
    /**
     * Edit mode on / off
     * @param {boolean} editable
     */
    setEditable(editable) {
        this._editable = editable;
        this._element.toggleClass('bambooo-dashboard-editing', editable);
    }
    /**
     * Edit mode
     * @returns {boolean}
     */
    isEditable() {
        return this._editable;
    }
    /**
     * Current layout (order and sizes)
     * @returns {DashboardLayoutItem[]}
     */
    getLayout() {
        return this._element.children('.bambooo-dashboard-cell').toArray().map((el) => ({
            id: `${jQuery(el).attr('data-id')}`,
            size: `${jQuery(el).attr('data-size')}`
        }));
    }
    /**
     * Apply a stored layout: known cells in its order and size, the others keep theirs after them
     * @param {DashboardLayoutItem[]} layout
     */
    setLayout(layout) {
        const placed = new Set();
        for (const entry of layout) {
            const cell = this._cells.get(entry.id);
            if (cell !== undefined && !placed.has(entry.id)) {
                cell.appendTo(this._element);
                this.setSize(entry.id, entry.size);
                placed.add(entry.id);
            }
        }
        for (const [id, cell] of this._cells) {
            if (!placed.has(id)) {
                cell.appendTo(this._element);
            }
        }
    }
    /**
     * Set the layout change callback
     * @param {DashboardLayoutChangeFn|null} fn
     */
    setLayoutChangeFn(fn) {
        this._onChange = fn;
    }
    /**
     * Report the layout
     * @protected
     */
    _emit() {
        this._onChange?.(this.getLayout());
    }
    /**
     * Grid CSS (once per document)
     * @protected
     */
    static _installStyle() {
        if (document.getElementById(DashboardGrid.STYLE_ID) !== null) {
            return;
        }
        const span = (size, cols) => `.bambooo-dashboard-cell[data-size="${size}"]{grid-column:span ${cols}}`;
        jQuery('<style />').attr('id', DashboardGrid.STYLE_ID).text([
            '.bambooo-dashboard-grid{display:grid;gap:1rem;grid-template-columns:repeat(12,minmax(0,1fr));margin-bottom:1rem}',
            '.bambooo-dashboard-cell{min-width:0;display:flex;flex-direction:column}',
            '.bambooo-dashboard-body{flex:1 1 auto;min-height:0}',
            '.bambooo-dashboard-cell>.bambooo-dashboard-body>.card{margin-bottom:0}',
            '.bambooo-dashboard-bar{display:none!important}',
            '.bambooo-dashboard-editing .bambooo-dashboard-bar{display:flex!important}',
            '.bambooo-dashboard-editing .bambooo-dashboard-cell{outline:1px dashed var(--bs-border-color);outline-offset:4px;border-radius:.25rem}',
            '.bambooo-dashboard-handle{cursor:grab}',
            span('S', 3), span('M', 6), span('L', 12),
            `@media (max-width:991.98px){${span('S', 6)}${span('M', 12)}}`,
            `@media (max-width:575.98px){${span('S', 12)}}`
        ].join('\n')).appendTo('head');
    }
}
exports.DashboardGrid = DashboardGrid;
