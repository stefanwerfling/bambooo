import {Widget, WidgetOptions} from '../../Widget';

/**
 * CaretType
 */
export enum CaretType {
    up = 'fa-caret-up',
    left = 'fa-caret-left',
    down = 'fa-caret-down'
}

/**
 * Caret options
 */
export type CaretOptions = WidgetOptions & {
    type?: CaretType;
};

/**
 * Caret object
 */
export class Caret extends Widget {

    /**
     * Constructor
     * @param {CaretOptions} opt
     */
    public constructor(opt?: CaretOptions) {
        let options: CaretOptions = {};

        if (opt) {
            options = opt;
        }

        const type = options.type ?? CaretType.up;
        let dp = '';

        switch (type) {
            case CaretType.down:
                dp = 'text-danger';
                break;

            case CaretType.left:
                dp = 'text-warning';
                break;

            case CaretType.up:
                dp = 'text-success';
                break;
        }

        options.element = jQuery('<span/>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        options.class = ['description-percentage', dp].concat(options.class);

        super(options);

        this._element.append(jQuery(`<i class="fas ${type}"></i> `));
    }

    /**
     * addValue
     * @param {JQuery|string} value
     */
    public addValue(value: JQuery|string): void {
        this._element.append(value);
    }

}