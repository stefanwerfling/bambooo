import { IWrapper } from './Base/IWrapper';
import { IBasePage } from './IBasePage';
/**
 * Interface Page loader
 */
export interface IPageLoader {
    /**
     * Return the wrapper
     * @returns {IWrapper}
     */
    getWrapper(): IWrapper;
    /**
     * Load a page
     * @param {IBasePage} page
     * @returns {Promise<boolean>}
     */
    load(page: IBasePage): Promise<boolean>;
}
