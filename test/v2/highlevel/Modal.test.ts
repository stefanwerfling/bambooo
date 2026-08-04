import {ButtonClass} from '../../../src/v2/Base/Content/Button/ButtonClass';
import {DialogConfirm} from '../../../src/v2/Base/Content/Dialog/DialogConfirm';
import {ModalDialog, ModalDialogType} from '../../../src/v2/Base/Modal/ModalDialog';

/**
 * ModalDialog
 */
describe('ModalDialog', (): void => {

    test('renders the Bootstrap 5 modal skeleton', (): void => {
        const modal = new ModalDialog({id: 'm1', modalType: ModalDialogType.small, title: 'Hi'});

        expect(modal.getElement().hasClass('modal')).toBe(true);
        expect(modal.getElement().hasClass('fade')).toBe(true);
        expect(modal.getElement().attr('id')).toBe('m1');
        expect(modal.getElement().attr('data-bs-backdrop')).toBe('static');
        expect(modal.getElement().find('.modal-dialog.modal-sm').length).toBe(1);
        expect(modal.getElement().find('.modal-title').text()).toBe('Hi');
        // Bootstrap 5 close button
        expect(modal.getElement().find('.btn-close').length).toBe(1);
        expect(modal.getElement().find('.close').length).toBe(0);
    });

    test('save button + read-only disable it', (): void => {
        const modal = new ModalDialog({id: 'm2'});
        const save = modal.addButtonSave('Speichern');

        expect(modal.getButtonSave()).toBe(save);
        expect(modal.getFooter().find('button').length).toBe(1);

        modal.setReadOnly(true);

        expect(modal.isReadOnly()).toBe(true);
        expect(save.getElement().hasClass('disabled')).toBe(true);
    });

    test('close button uses the Bootstrap 5 dismiss attribute', (): void => {
        const modal = new ModalDialog({id: 'm3'});
        const close = modal.addButtonClose();

        expect(close.getElement().attr('data-bs-dismiss')).toBe('modal');
    });

});

/**
 * DialogConfirm
 */
describe('DialogConfirm', (): void => {

    test('renders message and cancel/ok buttons, fires ok handler', (): void => {
        const dialog = new DialogConfirm({id: 'c1', buttonType: ButtonClass.danger});

        dialog.setTitle('Confirm');
        dialog.setMessage('Are you sure?');

        expect(dialog.getElement().find('.card-body').text()).toContain('Are you sure?');
        expect(dialog.getFooter().find('button').length).toBe(2);

        let clicked = false;
        dialog.setClickOk((): void => {
            clicked = true;
        });

        dialog.getFooter().find('button').last().trigger('click');

        expect(clicked).toBe(true);
    });

});
