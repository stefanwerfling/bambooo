import {LangText, LangTextOptions} from './LangText';

/**
 * LangText2 options
 */
export type LangText2Options = LangTextOptions & {
    params?: (string|number)[];
};

/**
 * LangText2 with params
 */
export class LangText2 extends LangText {

    /**
     * Constructor
     * @param {LangText2Options} opt
     */
    public constructor(opt: LangText2Options) {
        super(opt);

        this._element.data('lang_params', opt.params ?? []);
    }

}
