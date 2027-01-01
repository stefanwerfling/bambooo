"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathPicker = void 0;
const Lang_1 = require("../../../../Lang/Lang");
const Widget_1 = require("../../../Widget");
const PathMenu_1 = require("./PathMenu");
/**
 * PathPicker - text input for a path with a dropdown of the known paths (filtered while typing, keyboard), the
 * picked item shown below (label, type, source); free text stays possible, an unknown path is marked.
 */
class PathPicker extends Widget_1.Widget {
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
     * info line
     * @protected
     * @member {JQuery}
     */
    _info;
    /**
     * texts
     * @protected
     * @member {PathPickerOptions['texts']}
     */
    _texts;
    /**
     * new paths are fine
     * @protected
     * @member {boolean}
     */
    _allowNew;
    /**
     * change callback
     * @protected
     * @member {PathPickerChangeFn|null}
     */
    _onChange = null;
    /**
     * Constructor
     * @param {PathPickerOptions} opt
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
        options.class = ['bambooo-path-picker'].concat(options.class);
        super(options);
        this._texts = options.texts;
        this._allowNew = options.allowNew === true;
        const host = jQuery('<div class="bambooo-path-host input-group"/>').appendTo(this._element);
        this._input = jQuery('<input type="text" class="form-control font-monospace" autocomplete="off" spellcheck="false"/>')
            .val(options.value ?? '')
            .attr('placeholder', options.placeholder ?? '')
            .appendTo(host);
        const button = jQuery('<button type="button" class="btn btn-outline-secondary"/>')
            .attr('title', options.texts?.choose ?? Lang_1.Lang.t('Choose a value'))
            .append(jQuery('<i class="fa-solid fa-list-ul" aria-hidden="true"/>'))
            .appendTo(host);
        this._menu = new PathMenu_1.PathMenu({
            items: options.items,
            texts: options.texts,
            onPick: (item) => {
                this.setValue(item.path);
                this._onChange?.(item.path);
            }
        });
        host.append(this._menu.getElement());
        this._info = jQuery('<div class="bambooo-path-info"/>').appendTo(this._element);
        this._input.on('input', () => {
            this._menu.filter(this.getValue());
            this._menu.open();
            this._showInfo();
            this._onChange?.(this.getValue());
        });
        this._input.on('keydown', (e) => {
            if (e.key === 'ArrowDown' && !this._menu.isOpen()) {
                this._menu.filter('');
                this._menu.open();
                e.preventDefault();
                return;
            }
            if (this._menu.key(e.key)) {
                e.preventDefault();
            }
        });
        this._input.on('blur', () => {
            window.setTimeout(() => {
                this._menu.close();
            }, 150);
        });
        button.on('click', () => {
            if (this._menu.isOpen()) {
                this._menu.close();
                return;
            }
            this._menu.filter('');
            this._menu.open();
            this._input.trigger('focus');
        });
        if (options.readOnly === true) {
            this._input.prop('readonly', true);
            button.prop('disabled', true);
        }
        this._showInfo();
    }
    /**
     * Value (trimmed)
     * @returns {string}
     */
    getValue() {
        return `${this._input.val() ?? ''}`.trim();
    }
    /**
     * Set the value
     * @param {string} value
     */
    setValue(value) {
        this._input.val(value);
        this._showInfo();
    }
    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    setItems(items) {
        this._menu.setItems(items);
        this._showInfo();
    }
    /**
     * Set the change callback
     * @param {PathPickerChangeFn|null} fn
     */
    setChangeFn(fn) {
        this._onChange = fn;
    }
    /**
     * Info line: the picked item or "unknown"
     * @protected
     */
    _showInfo() {
        this._info.empty();
        const value = this.getValue();
        if (value === '' || this._menu.getItems().length === 0) {
            return;
        }
        const item = this._menu.find(value);
        const container = item === undefined ? this._menu.container(value) : undefined;
        if (container !== undefined) {
            const name = container.label ?? container.path;
            this._info.removeClass('text-warning-emphasis').addClass('text-body-secondary')
                .append(jQuery('<i class="fa-solid fa-fw me-1" aria-hidden="true"/>').addClass(PathMenu_1.PathMenu.ICONS[container.type ?? 'unknown'] ?? PathMenu_1.PathMenu.ICONS.unknown), document.createTextNode(this._texts?.inside?.replace('%s', name) ?? Lang_1.Lang.t('Inside %s', name)));
            return;
        }
        if (item === undefined && this._allowNew) {
            this._info.addClass('text-body-secondary').removeClass('text-warning-emphasis')
                .append(jQuery('<i class="fa-solid fa-plus me-1" aria-hidden="true"/>'), document.createTextNode(this._texts?.newValue ?? Lang_1.Lang.t('New value')));
            return;
        }
        if (item === undefined) {
            this._info.addClass('text-warning-emphasis').removeClass('text-body-secondary')
                .append(jQuery('<i class="fa-solid fa-triangle-exclamation me-1" aria-hidden="true"/>'), document.createTextNode(this._texts?.unknown ?? Lang_1.Lang.t('Not known here - check the path.')));
            return;
        }
        const parts = [];
        if (item.label !== undefined) {
            parts.push(item.label);
        }
        if (item.type !== undefined) {
            parts.push(this._menu.typeLabel(item.type));
        }
        if (item.source !== undefined) {
            parts.push(item.source);
        }
        if (item.partial === true) {
            parts.push(this._texts?.partial ?? Lang_1.Lang.t('not always set'));
        }
        this._info.removeClass('text-warning-emphasis').addClass('text-body-secondary')
            .append(jQuery('<i class="fa-solid fa-fw me-1" aria-hidden="true"/>').addClass(PathMenu_1.PathMenu.ICONS[item.type ?? 'unknown'] ?? PathMenu_1.PathMenu.ICONS.unknown), document.createTextNode(parts.join(' · ')));
    }
}
exports.PathPicker = PathPicker;
