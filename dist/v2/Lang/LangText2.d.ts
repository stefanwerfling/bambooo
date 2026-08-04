import { LangText, LangTextOptions } from './LangText';
/**
 * LangText2 options
 */
export type LangText2Options = LangTextOptions & {
    params?: (string | number)[];
};
/**
 * LangText2 with params
 */
export declare class LangText2 extends LangText {
    /**
     * Constructor
     * @param {LangText2Options} opt
     */
    constructor(opt: LangText2Options);
}
