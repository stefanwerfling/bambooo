import {DialogInfo} from '../../../src/v2/Base/Content/Dialog/DialogInfo';
import {ModalDialogType} from '../../../src/v2/Base/Modal/ModalDialog';

/**
 * DialogInfo.info id guard
 */
describe('DialogInfo.info', (): void => {

    afterEach((): void => {
        jQuery('.modal').remove();
    });

    test('second info() with the same id is ignored while the first is open', (): void => {
        DialogInfo.info('dup_test', ModalDialogType.small, 'T', 'one');
        DialogInfo.info('dup_test', ModalDialogType.small, 'T', 'two');

        expect(jQuery('#dup_test').length).toBe(1);

        jQuery('#dup_test .btn').last().trigger('click');
        jQuery('.modal').remove();
    });

    test('hide()+destroy() in the ok handler frees the id — dialog opens again', (): void => {
        const okDestroy = (_e: JQuery.ClickEvent, dialog: DialogInfo): void => {
            dialog.hide();
            dialog.destroy();
        };

        DialogInfo.info('repeat_test', ModalDialogType.small, 'T', 'first', okDestroy);
        jQuery('#repeat_test').find('.modal-footer .btn').trigger('click');
        jQuery('#repeat_test').remove();

        DialogInfo.info('repeat_test', ModalDialogType.small, 'T', 'second', okDestroy);

        expect(jQuery('#repeat_test').length).toBe(1);
        expect(jQuery('#repeat_test').text()).toContain('second');
    });

});
