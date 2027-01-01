"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathMenu = void 0;
const Lang_1 = require("../../../../Lang/Lang");
/**
 * PathMenu - dropdown of path items as an indented tree (type icon, path, label, source, "not always set"), filtered
 * by text, keyboard navigation (up / down / enter / escape). Used by PathPicker, PathListInput and TemplateInput;
 * the host places it (absolute, below its control).
 */
class PathMenu {
    /**
     * icons per type (Font Awesome)
     */
    /**
     * Types whose inner paths are free (not listed one by one)
     * @member {string[]}
     */
    static OPEN_TYPES = ['object', 'array', 'unknown', 'any'];
    static ICONS = {
        string: 'fa-font',
        number: 'fa-hashtag',
        boolean: 'fa-toggle-on',
        date: 'fa-calendar',
        object: 'fa-folder-open',
        array: 'fa-list',
        unknown: 'fa-circle-question'
    };
    /**
     * style element id
     */
    static STYLE_ID = 'bambooo-path-style';
    /**
     * root element
     * @protected
     * @member {JQuery}
     */
    _element;
    /**
     * list element
     * @protected
     * @member {JQuery}
     */
    _list;
    /**
     * search field (null: filtered by the host)
     * @protected
     * @member {JQuery|null}
     */
    _search = null;
    /**
     * items
     * @protected
     * @member {PathItem[]}
     */
    _items = [];
    /**
     * shown items
     * @protected
     * @member {PathItem[]}
     */
    _shown = [];
    /**
     * active row
     * @protected
     * @member {number}
     */
    _active = 0;
    /**
     * current filter
     * @protected
     * @member {string}
     */
    _filter = '';
    /**
     * options
     * @protected
     * @member {PathMenuOptions}
     */
    _options;
    /**
     * outside click handler while open
     * @protected
     */
    _outside = null;
    /**
     * Constructor
     * @param {PathMenuOptions} options
     */
    constructor(options = {}) {
        this._options = options;
        PathMenu.installStyle();
        this._element = jQuery('<div class="bambooo-path-menu dropdown-menu shadow"/>');
        if (options.search === true) {
            this._search = jQuery('<input type="search" class="form-control form-control-sm"/>')
                .attr('placeholder', options.texts?.search ?? Lang_1.Lang.t('Search values'))
                .appendTo(jQuery('<div class="px-2 pb-2"/>').appendTo(this._element));
            this._search.on('input', () => {
                this.filter(`${this._search?.val() ?? ''}`);
            });
            this._search.on('keydown', (e) => {
                if (this.key(e.key)) {
                    e.preventDefault();
                }
            });
        }
        this._list = jQuery('<div class="bambooo-path-list"/>').appendTo(this._element);
        this.setItems(options.items ?? []);
    }
    /**
     * Element
     * @returns {JQuery}
     */
    getElement() {
        return this._element;
    }
    /**
     * Set the items
     * @param {PathItem[]} items
     */
    setItems(items) {
        this._items = [...items].sort((a, b) => a.path.localeCompare(b.path));
        this._render();
    }
    /**
     * Items
     * @returns {PathItem[]}
     */
    getItems() {
        return this._items;
    }
    /**
     * Item of a path
     * @param {string} path
     * @returns {PathItem|undefined}
     */
    find(path) {
        return this._items.find((i) => i.path === path);
    }
    /**
     * The nearest item a path lies inside of, when that item has no known children structure (type object, array,
     * unknown or without type): e.g. `body.status` inside `body` (a free request body)
     * @param {string} path
     * @returns {PathItem|undefined}
     */
    container(path) {
        let found;
        for (const item of this._items) {
            const inside = path.startsWith(`${item.path}.`) || path.startsWith(`${item.path}[`);
            if (inside && PathMenu.OPEN_TYPES.includes(item.type ?? 'unknown') && (found === undefined || item.path.length > found.path.length)) {
                found = item;
            }
        }
        return found;
    }
    /**
     * Filter the rows (path, label, description, sample)
     * @param {string} text
     */
    filter(text) {
        this._filter = text.trim().toLowerCase();
        this._active = 0;
        this._render();
    }
    /**
     * Open (and focus the own search field)
     */
    open() {
        if (this.isOpen()) {
            return;
        }
        this._element.addClass('show');
        if (this._search !== null) {
            this._search.val('');
            this.filter('');
            window.setTimeout(() => {
                this._search?.trigger('focus');
            }, 0);
        }
        this._outside = (e) => {
            const target = e.target;
            const host = this._element.parent().get(0);
            if (target !== null && host !== undefined && !host.contains(target)) {
                this.close();
                this._options.onClose?.();
            }
        };
        document.addEventListener('mousedown', this._outside, true);
    }
    /**
     * Close
     */
    close() {
        this._element.removeClass('show');
        if (this._outside !== null) {
            document.removeEventListener('mousedown', this._outside, true);
            this._outside = null;
        }
    }
    /**
     * Open
     * @returns {boolean}
     */
    isOpen() {
        return this._element.hasClass('show');
    }
    /**
     * Keyboard: ArrowDown / ArrowUp move, Enter picks, Escape closes (true: the key was used)
     * @param {string} key
     * @returns {boolean}
     */
    key(key) {
        if (!this.isOpen()) {
            return false;
        }
        switch (key) {
            case 'ArrowDown':
                this._setActive(Math.min(this._shown.length - 1, this._active + 1), true);
                return true;
            case 'ArrowUp':
                this._setActive(Math.max(0, this._active - 1), true);
                return true;
            case 'Enter': {
                const item = this._shown[this._active];
                if (item === undefined) {
                    return false;
                }
                this._pick(item);
                return true;
            }
            case 'Escape':
                this.close();
                this._options.onClose?.();
                return true;
        }
        return false;
    }
    /**
     * Name of a type for people
     * @param {string} type
     * @returns {string}
     */
    typeLabel(type) {
        return this._options.texts?.typeLabel?.(type) ?? type;
    }
    /**
     * Pick an item
     * @param {PathItem} item
     * @protected
     */
    _pick(item) {
        this.close();
        this._options.onPick?.(item);
    }
    /**
     * Mark the active row
     * @param {number} index
     * @param {boolean} scroll scroll it into view (keyboard)
     * @protected
     */
    _setActive(index, scroll = false) {
        this._active = index;
        const rows = this._list.children('.bambooo-path-row');
        rows.removeClass('active');
        const row = rows.eq(index);
        row.addClass('active');
        if (scroll) {
            row.get(0)?.scrollIntoView({ block: 'nearest' });
        }
    }
    /**
     * Render the rows
     * @protected
     */
    _render() {
        this._list.empty();
        const filter = this._filter;
        this._shown = filter === '' ? this._items : this._items.filter((i) => `${i.path} ${i.label ?? ''} ${i.description ?? ''} ${i.sample ?? ''}`.toLowerCase().includes(filter));
        if (this._shown.length === 0) {
            jQuery('<div class="px-3 py-2 small text-body-secondary"/>')
                .text(this._items.length === 0 ? this._options.texts?.empty ?? Lang_1.Lang.t('No values known here.') : this._options.texts?.noMatch ?? Lang_1.Lang.t('No match.'))
                .appendTo(this._list);
            return;
        }
        this._shown.forEach((item, index) => {
            this._list.append(this._row(item, index, filter === ''));
        });
        this._setActive(Math.min(this._active, this._shown.length - 1));
    }
    /**
     * One row
     * @param {PathItem} item
     * @param {number} index
     * @param {boolean} tree indent children
     * @returns {JQuery}
     * @protected
     */
    _row(item, index, tree) {
        const parts = item.path.split('.');
        const row = jQuery('<button type="button" class="dropdown-item bambooo-path-row d-flex align-items-center gap-2"/>')
            .css('padding-left', `${0.75 + ((tree ? parts.length - 1 : 0) * 1.1)}rem`)
            .attr('title', item.description ?? item.path)
            .attr('data-path', item.path);
        jQuery('<i class="fa-solid fa-fw bambooo-path-icon" aria-hidden="true"/>')
            .addClass(PathMenu.ICONS[item.type ?? 'unknown'] ?? PathMenu.ICONS.unknown)
            .appendTo(row);
        const main = jQuery('<span class="flex-grow-1 text-truncate"/>').appendTo(row);
        jQuery('<span class="bambooo-path-name"/>').text(tree ? parts[parts.length - 1] : item.path).appendTo(main);
        if (item.label !== undefined && item.label !== parts[parts.length - 1]) {
            jQuery('<span class="text-body-secondary ms-2"/>').text(item.label).appendTo(main);
        }
        if (item.sample !== undefined) {
            jQuery('<span class="small font-monospace text-body-secondary text-truncate bambooo-path-sample"/>').text(item.sample).attr('title', item.sample).appendTo(row);
        }
        if (item.partial === true) {
            jQuery('<span class="badge rounded-pill bambooo-path-partial"/>').text(this._options.texts?.partial ?? Lang_1.Lang.t('not always set')).appendTo(row);
        }
        if (item.source !== undefined) {
            jQuery('<span class="small text-body-secondary text-truncate bambooo-path-source"/>').text(item.source).appendTo(row);
        }
        if (item.type !== undefined) {
            jQuery('<span class="badge bambooo-path-type"/>').text(this.typeLabel(item.type)).appendTo(row);
        }
        row.on('mousedown', (e) => {
            // keep the focus (and the caret) in the host control
            e.preventDefault();
        });
        row.on('mouseenter', () => {
            this._setActive(index);
        });
        row.on('click', () => {
            this._pick(item);
        });
        return row;
    }
    /**
     * CSS of the path widgets (once per document)
     */
    static installStyle() {
        if (document.getElementById(PathMenu.STYLE_ID) !== null) {
            return;
        }
        jQuery('<style />').attr('id', PathMenu.STYLE_ID).text([
            '.bambooo-path-host{position:relative}',
            '.bambooo-path-sample{max-width:12rem}',
            '.bambooo-path-menu{position:absolute;left:0;right:0;top:100%;z-index:1060;max-height:320px;overflow:auto;padding:.5rem 0;margin-top:.25rem;border-radius:.5rem}',
            '.bambooo-path-row{font-size:.875rem;padding-top:.35rem;padding-bottom:.35rem;white-space:nowrap}',
            '.bambooo-path-row.active,.bambooo-path-row:active{background:var(--bs-primary-bg-subtle);color:var(--bs-body-color)}',
            '.bambooo-path-icon{color:var(--bs-primary);opacity:.8}',
            '.bambooo-path-name{font-family:var(--bs-font-monospace);font-weight:600}',
            '.bambooo-path-type{background:var(--bs-secondary-bg);color:var(--bs-secondary-color);font-weight:500}',
            '.bambooo-path-partial{background:var(--bs-warning-bg-subtle);color:var(--bs-warning-text-emphasis);font-weight:500}',
            '.bambooo-path-source{max-width:10rem}',
            '.bambooo-path-info{font-size:.8rem;margin-top:.25rem}',
            '.bambooo-tpl{min-height:calc(1.5em + .75rem + 2px);white-space:pre-wrap;word-break:break-word;cursor:text}',
            '.bambooo-tpl[data-multiline="1"]{min-height:6rem}',
            '.bambooo-tpl:empty::before{content:attr(data-placeholder);color:var(--bs-secondary-color)}',
            '.bambooo-tpl-chip{display:inline-flex;align-items:center;gap:.25rem;padding:0 .5rem;margin:0 .1rem;border-radius:1rem;background:var(--bs-primary-bg-subtle);color:var(--bs-primary-text-emphasis);font-size:.85em;font-family:var(--bs-font-monospace);line-height:1.6;cursor:pointer;user-select:none;vertical-align:baseline}',
            '.bambooo-tpl-chip:hover{background:var(--bs-primary-border-subtle)}',
            '.bambooo-tpl-chip[data-known="0"]{background:var(--bs-warning-bg-subtle);color:var(--bs-warning-text-emphasis)}',
            '.bambooo-path-tags{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.35rem}',
            '.bambooo-path-tags:empty{display:none}'
        ].join('\n')).appendTo('head');
    }
}
exports.PathMenu = PathMenu;
