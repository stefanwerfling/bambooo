import {Lang} from '../../../../Lang/Lang';
import {Widget, WidgetOptions} from '../../../Widget';
import {PathItem, PathTexts} from './PathItem';
import {PathMenu} from './PathMenu';

/**
 * PathListInput options
 */
export type PathListInputOptions = WidgetOptions & {
    value?: string[];
    items?: PathItem[];
    readOnly?: boolean;
    texts?: PathTexts & {

        /**
         * input placeholder, default 'Add a value…'
         */
        add?: string;

        /**
         * title of the remove button, default 'Remove'
         */
        remove?: string;
    };
};

/**
 * PathListInput - a list of paths as removable tags; new ones are typed (Enter) or picked from the known paths.
 */
export class PathListInput extends Widget {

    /**
     * paths
     * @protected
     * @member {string[]}
     */
    protected _value: string[];

    /**
     * tags
     * @protected
     * @member {JQuery}
     */
    protected _tags: JQuery;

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
     * read-only
     * @protected
     * @member {boolean}
     */
    protected _readOnly: boolean;

    /**
     * texts
     * @protected
     * @member {PathListInputOptions['texts']}
     */
    protected _texts: PathListInputOptions['texts'];

    /**
     * Constructor
     * @param {PathListInputOptions} opt
     */
    public constructor(opt?: PathListInputOptions) {
        const options: PathListInputOptions = opt ?? {};

        options.element = jQuery<HTMLDivElement>('<div/>');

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
        .attr('placeholder', options.texts?.add ?? Lang.t('Add a value…'))
        .appendTo(host);

        this._menu = new PathMenu({
            items: options.items,
            texts: options.texts,
            onPick: (item: PathItem): void => {
                this._add(item.path);
            }
        });

        host.append(this._menu.getElement());

        this._input.on('input focus', (): void => {
            this._menu.filter(`${this._input.val() ?? ''}`);
            this._menu.open();
        });

        this._input.on('keydown', (e: JQuery.KeyDownEvent): void => {
            if (this._menu.key(e.key)) {
                e.preventDefault();
                return;
            }

            if (e.key === 'Enter') {
                e.preventDefault();
                this._add(`${this._input.val() ?? ''}`);
            }
        });

        this._input.on('blur', (): void => {
            window.setTimeout((): void => {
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
    public getValue(): string[] {
        return [...this._value];
    }

    /**
     * Set the paths
     * @param {string[]} value
     */
    public setValue(value: string[]): void {
        this._value = [...value];
        this._renderTags();
    }

    /**
     * Set the known paths
     * @param {PathItem[]} items
     */
    public setItems(items: PathItem[]): void {
        this._menu.setItems(items);
        this._renderTags();
    }

    /**
     * Add a path
     * @param {string} path
     * @protected
     */
    protected _add(path: string): void {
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
    protected _renderTags(): void {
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
                .attr('aria-label', this._texts?.remove ?? Lang.t('Remove'))
                .on('click', (): void => {
                    this._value = this._value.filter((v: string): boolean => v !== path);
                    this._renderTags();
                })
                .appendTo(tag);
            }
        }
    }

}
