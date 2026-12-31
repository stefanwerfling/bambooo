"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathListInput = void 0;
const Lang_1 = require("../../../../Lang/Lang");
const Widget_1 = require("../../../Widget");
const PathMenu_1 = require("./PathMenu");
/**
 * PathListInput - a list of paths as removable tags; new ones are typed (Enter) or picked from the known paths.
 */
class PathListInput extends Widget_1.Widget {
    /**
     * paths
     * @protected
     * @member {string[]}
     */
    _value;
    /**
     * tags
     * @protected
     * @member {JQuery}
     */
    _tags;
    /**
     * input
     * @protected
     * @member {JQuery}
     */
    _input;
    /**
     * menu
     * @protected
     * @member {PathMenu}
     */
    _menu;
    /**
     * read-only
     * @protected
     * @member {boolean}
     */
    _readOnly;
    /**
     * texts
     * @protected
     * @member {PathListInputOptions['texts']}
     */
    _texts;
    /**
     * Constructor
     * @param {PathListInputOptions} opt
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
        options.class = ['bambooo-path-list-input'].concat(options.class);
        super(options);
        this._value = [...options.value ?? []];
        this._readOnly = options.readOnly === true;
        this._texts = options.texts;
        this._tags = jQuery('<div class="bambooo-path-tags"/>').appendTo(this._element);
        const host = jQuery('<div class="bambooo-path-host"/>').appendTo(this._element);
        this._input = jQuery('<input type="text" class="form-control form-control-sm font-monospace" autocomplete="off" spellcheck="false"/>')
            .attr('placeholder', options.texts?.add ?? Lang_1.Lang.t('Add a value…'))
            .appendTo(host);
        this._menu = new PathMenu_1.PathMenu({
            items: options.items,
            texts: options.texts,
            onPick: (item) => {
                this._add(item.path);
            }
        });
        host.append(this._menu.getElement());
        this._input.on('input focus', () => {
            this._menu.filter(`${this._input.val() ?? ''}`);
            this._menu.open();
        });
        this._input.on('keydown', (e) => {
            if (this._menu.key(e.key)) {
                e.preventDefault();
                return;
            }
            if (e.key === 'Enter') {
                e.preventDefault();
                this._add(`${this._input.val() ?? ''}`);
            }
        });
        this._input.on('blur', () => {
            window.setTimeout(() => {
                this._menu.close();
            }, 150);
        });
        if (this._readOnly) {
            host.hide();
        }
        this._renderTags();
    }
    /**
     * Paths
     * @returns {string[]}
     */
    getValue() {
        return [...this._value];
    }
    /**
     * Set the paths
     * @param {string[]} value
     */
    setValue(value) {
        this._value = [...value];
        this._renderTags();
    }
    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    setItems(items) {
        this._menu.setItems(items);
        this._renderTags();
    }
    /**
     * Add a path
     * @param {string} path
     * @protected
     */
    _add(path) {
        const p = path.trim();
        this._input.val('');
        if (p !== '' && !this._value.includes(p)) {
            this._value.push(p);
            this._renderTags();
        }
    }
    /**
     * Render the tags
     * @protected
     */
    _renderTags() {
        this._tags.empty();
        for (const path of this._value) {
            const item = this._menu.find(path);
            const known = item !== undefined || this._menu.getItems().length === 0;
            const tag = jQuery('<span class="bambooo-tpl-chip"/>')
                .attr('data-known', known ? '1' : '0')
                .attr('title', item?.label ?? path)
                .text(path)
                .appendTo(this._tags);
            if (!this._readOnly) {
                jQuery('<button type="button" class="btn-close" style="font-size:.55rem"/>')
                    .attr('aria-label', this._texts?.remove ?? Lang_1.Lang.t('Remove'))
                    .on('click', () => {
                    this._value = this._value.filter((v) => v !== path);
                    this._renderTags();
                })
                    .appendTo(tag);
            }
        }
    }
}
exports.PathListInput = PathListInput;
