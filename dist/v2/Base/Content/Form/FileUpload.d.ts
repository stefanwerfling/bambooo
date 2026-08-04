import { Card, CardOptions } from '../Card/Card';
/**
 * FileUpload options
 */
export type FileUploadOptions = CardOptions;
/**
 * FileUpload (a Card with an action row for upload controls)
 */
export declare class FileUpload extends Card {
    /**
     * Constructor
     * @param {FileUploadOptions} opt
     */
    constructor(opt?: FileUploadOptions);
}
