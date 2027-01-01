import {Lang} from '../../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../../Widget';
import {PathItem, PathTexts} from './PathItem';
import {PathMenu} from './PathMenu';

/**
 * Called after the value changed
 */
export type PathPickerChangeFn = (value: string) => void;

/**
 * PathPicker options
 */
export type PathPickerOptions = WidgetOptions & {
    value?: string;
    items?: PathItem[];
    placeholder?: string;
    readOnly?: boolean;

    /**
     * new paths are fine (a target that gets created): an unknown value is shown as new, not as a warning
     */
    allowNew?: boolean;
    texts?: PathTexts & {

        /**
         * info under an unknown value with allowNew, default 'New value'
         */
        newValue?: string;

        /**
         * info under an unknown value, default 'Not known here - check the path.'
         */
        unknown?: string;

        /**
         * title of the list button, default 'Choose a value'
         */
        choose?: string;

        /**
         * info under a path inside a free value (%s: its label or path), default 'Inside %s'
         */
        inside?: string;
    };
};

/**
 * PathPicker - text input for a path with a dropdown of the known paths (filtered while typing, keyboard), the
 * picked item shown below (label, type, source); free text stays possible, an unknown path is marked.
 */
export class PathPicker extends Widget {

    /**
     * input
     * @protected
     * @member {JQuery}
     */
    protected _input: JQuery;

    /**
     * menu
     * @protected
     * @member {PathMenu}
     */
    protected _menu: PathMenu;

    /**
     * info line
     * @protected
     * @member {JQuery}
     */
    protected _info: JQuery;

    /**
     * texts
     * @protected
     * @member {PathPickerOptions['texts']}
     */
    protected _texts: PathPickerOptions['texts'];

    /**
     * new paths are fine
     * @protected
     * @member {boolean}
     */
    protected _allowNew: boolean;

    /**
     * change callback
     * @protected
     * @member {PathPickerChangeFn|null}
     */
    protected _onChange: PathPickerChangeFn|null = null;

    /**
     * Constructor
     * @param {PathPickerOptions} opt
     */
    public constructor(opt?: PathPickerOptions) {
        const options: PathPickerOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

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
        .attr('title', options.texts?.choose ?? Lang.t('Choose a value'))
        .append(jQuery('<i class="fa-solid fa-list-ul" aria-hidden="true"/>'))
        .appendTo(host);

        this._menu = new PathMenu({
            items: options.items,
            texts: options.texts,
            onPick: (item: PathItem): void => {
                this.setValue(item.path);
                this._onChange?.(item.path);
            }
        });

        host.append(this._menu.getElement());
        this._info = jQuery('<div class="bambooo-path-info"/>').appendTo(this._element);

        this._input.on('input', (): void => {
            this._menu.filter(this.getValue());
            this._menu.open();
            this._showInfo();
            this._onChange?.(this.getValue());
        });

        this._input.on('keydown', (e: JQuery.KeyDownEvent): void => {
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

        this._input.on('blur', (): void => {
            window.setTimeout((): void => {
                this._menu.close();
            }, 150);
        });

        button.on('click', (): void => {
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
    public getValue(): string {
        return `${this._input.val() ?? ''}`.trim();
    }

    /**
     * Set the value
     * @param {string} value
     */
    public setValue(value: string): void {
        this._input.val(value);
        this._showInfo();
    }

    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    public setItems(items: PathItem[]): void {
        this._menu.setItems(items);
        this._showInfo();
    }

    /**
     * Set the change callback
     * @param {PathPickerChangeFn|null} fn
     */
    public setChangeFn(fn: PathPickerChangeFn|null): void {
        this._onChange = fn;
    }

    /**
     * Info line: the picked item or "unknown"
     * @protected
     */
    protected _showInfo(): void {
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
            .append(jQuery('<i class="fa-solid fa-fw me-1" aria-hidden="true"/>').addClass(PathMenu.ICONS[container.type ?? 'unknown'] ?? PathMenu.ICONS.unknown),
                document.createTextNode(this._texts?.inside?.replace('%s', name) ?? Lang.t('Inside %s', name)));
            return;
        }

        if (item === undefined && this._allowNew) {
            this._info.addClass('text-body-secondary').removeClass('text-warning-emphasis')
            .append(jQuery('<i class="fa-solid fa-plus me-1" aria-hidden="true"/>'), document.createTextNode(this._texts?.newValue ?? Lang.t('New value')));
            return;
        }

        if (item === undefined) {
            this._info.addClass('text-warning-emphasis').removeClass('text-body-secondary')
            .append(jQuery('<i class="fa-solid fa-triangle-exclamation me-1" aria-hidden="true"/>'), document.createTextNode(this._texts?.unknown ?? Lang.t('Not known here - check the path.')));
            return;
        }

        const parts: string[] = [];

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
            parts.push(this._texts?.partial ?? Lang.t('not always set'));
        }

        this._info.removeClass('text-warning-emphasis').addClass('text-body-secondary')
        .append(jQuery('<i class="fa-solid fa-fw me-1" aria-hidden="true"/>').addClass(PathMenu.ICONS[item.type ?? 'unknown'] ?? PathMenu.ICONS.unknown), document.createTextNode(parts.join(' · ')));
    }

}
