import {Widget, WidgetOptions} from '../../Widget';

/**
 * IconFa
 */
export enum IconFa {
    edit = 'fa fa-edit',
    add = 'fa fa-plus',
    trash = 'fa fa-trash',
    copy = 'fa fa-copy',
    sync = 'fa fa-sync',

    bars = 'fas fa-bars',

    ban = 'icon fas fa-ban',
    info = 'icon fas fa-info',
    alert = 'icon fas fa-exclamation-triangle',
    success = 'icon fas fa-check',

    hockeypuck = 'fa fa-hockey-puck',
    ethernet = 'fa fa-ethernet',
    certificate = 'fa-file-certificate',

    share = 'fa fa-share',
    lock = 'fa fa-lock',

    calendar = 'fa fa-calendar',
    clock = 'far fa-clock',
    external_link = 'fa fa-external-link-alt',
    book = 'fa fa-book',

    redo = 'fa fa-redo-alt',
    paperclip = 'fas fa-paperclip',
    camera = 'fas fa-camera'
}

/**
 * Icon options
 */
export type IconOptions = WidgetOptions & {
    symbol?: IconFa|string;
};

/**
 * Icon object
 */
export class Icon extends Widget {

    /**
     * Constructor
     * @param {IconOptions} opt
     */
    public constructor(opt?: IconOptions) {
        let options: IconOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery('<i/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const classes: string[] = [];

        if (options.symbol !== undefined) {
            classes.push(options.symbol);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

}