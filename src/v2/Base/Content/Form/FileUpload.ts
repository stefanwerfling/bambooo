import {Card, CardOptions} from '../Card/Card';
import {FormRow, FormRowColType} from './FormRow';

/**
 * FileUpload options
 */
export type FileUploadOptions = CardOptions;

/**
 * FileUpload (a Card with an action row for upload controls)
 */
export class FileUpload extends Card {

    /**
     * Constructor
     * @param {FileUploadOptions} opt
     */
    public constructor(opt?: FileUploadOptions) {
        super(opt);

        const rowAction = new FormRow();
        rowAction.appendTo(this.getBodyElement());
        rowAction.createCol(6, FormRowColType.lg);
    }

}
