import {FormDialog} from '../../../src/v2/Base/Content/Dialog/FormDialog';
import {FormFieldSpecType} from '../../../src/v2/Base/Content/Form/FormRenderer';

const flush = async(): Promise<void> => {
    await new Promise<void>((resolve): void => {
        setTimeout(resolve, 0);
    });
};

/**
 * FormDialog
 */
describe('FormDialog', (): void => {

    afterEach((): void => {
        jQuery('.modal').remove();
    });

    test('save resolves with the values after client and extra checks', async(): Promise<void> => {
        const seen: Record<string, unknown>[] = [];
        const dialog = new FormDialog({
            title: 'Approve',
            intro: 'Check the order',
            fields: [{key: 'comment', type: FormFieldSpecType.text, label: 'Comment', required: true}],
            validate: (values: Record<string, unknown>): {key: string; message: string;}[] => {
                seen.push(values);

                return values.comment === 'bad' ? [{key: 'comment', message: 'Not allowed'}] : [];
            }
        });

        const result = dialog.open();
        const save = (): void => {
            dialog.getButtonSave()?.getElement().trigger('click');
        };

        expect(dialog.getBody().text()).toContain('Check the order');

        save();
        await flush();
        expect(dialog.getForm().getGroup('comment')?.getError()).toBe('Required');
        expect(seen).toEqual([]);

        dialog.getElement().find('input').val('bad');
        save();
        await flush();
        expect(dialog.getForm().getGroup('comment')?.getError()).toBe('Not allowed');

        dialog.getElement().find('input').val('fine');
        save();

        await expect(result).resolves.toEqual({comment: 'fine'});
        expect(jQuery('body').find(dialog.getElement()).length).toBe(0);
    });

    test('close resolves with null', async(): Promise<void> => {
        const dialog = new FormDialog({fields: [{key: 'a', type: FormFieldSpecType.text, label: 'A'}], destroyOnClose: false});
        const result = dialog.open();

        dialog.getButtonClose()?.getElement().trigger('click');

        await expect(result).resolves.toBeNull();
        expect(jQuery('body').find(dialog.getElement()).length).toBe(1);
    });

});
