import {Widget, WidgetOptions} from '../../Widget';

/**
 * FormRowColType
 */
export enum FormRowColType {
    none = 0,
    sm = 1,
    lg = 2,
    auto = 3
}

/**
 * FormRow options
 */
export type FormRowOptions = WidgetOptions & {
    style?: string;
};

/**
 * FormRow object
 */
export class FormRow extends Widget {

    /**
     * Constructor
     * @param {FormRowOptions} opt
     */
    public constructor(opt?: FormRowOptions) {
        let options: FormRowOptions = {};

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

        const classes: string[] = ['row'];

        if (options.style) {
            classes.push(options.style);
        }

        options.class = classes.concat(options.class);

        super(options);
    }

    /**
     * Create a col element
     * @param {number} size
     * @param {FormRowColType} colType
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    public createCol(size: number, colType: FormRowColType = FormRowColType.sm, addClass?: string): JQuery<HTMLDivElement> {
        let tclass = 'col';
        let tsize = size;

        switch (colType) {
            case FormRowColType.none:
                break;

            case FormRowColType.sm:
                tclass = `${tclass}-sm`;
                break;

            case FormRowColType.lg:
                tclass = `${tclass}-lg`;
                break;

            case FormRowColType.auto:
                tclass = `${tclass}-auto`;
                tsize = 0;
                break;
        }

        if (tsize > 0) {
            tclass = `${tclass}-${size}`;
        }

        if (addClass) {
            tclass = `${tclass} ${addClass}`;
        }

        return jQuery<HTMLDivElement>(`<div class="${tclass}">`).appendTo(this._element);
    }

    /**
     * Create auto col element
     * @param {string} addClass
     * @returns {JQuery<HTMLDivElement>}
     */
    public createAutoCol(addClass?: string): JQuery<HTMLDivElement> {
        return this.createCol(0, FormRowColType.auto, addClass);
    }

}
