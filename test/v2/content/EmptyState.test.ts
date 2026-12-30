import {EmptyState} from '../../../src/v2/Base/Content/Empty/EmptyState';
import {Toast} from '../../../src/v2/Base/Content/Toast/Toast';

/**
 * EmptyState
 */
describe('EmptyState', (): void => {

    test('renders icon, title, text (plain text) and the action', (): void => {
        let clicked = 0;
        const empty = new EmptyState({icon: 'fas fa-check', title: 'No tasks', text: '<i>All done</i>', actionTitle: 'Reload', action: (): void => {
            clicked++;
        }});
        const el = empty.getElement();

        expect(el.find('i.fa-check').length).toBe(1);
        expect(el.text()).toContain('No tasks');
        expect(el.text()).toContain('<i>All done</i>');

        el.find('button').trigger('click');
        expect(clicked).toBe(1);

        empty.setAction('x', null);
        expect(el.find('button').length).toBe(0);
    });

});

/**
 * Toast
 */
describe('Toast', (): void => {

    test('fires a toast with plain text title', async(): Promise<void> => {
        const fire = jest.fn().mockResolvedValue({});

        jest.spyOn(Toast, 'getSwal').mockReturnValue({fire: fire} as unknown as ReturnType<typeof Toast.getSwal>);

        await Toast.success('Saved');
        await Toast.error('Failed', 'details');

        expect(fire).toHaveBeenNthCalledWith(1, {icon: 'success', titleText: 'Saved'});
        expect(fire).toHaveBeenNthCalledWith(2, {icon: 'error', titleText: 'Failed', text: 'details'});
    });

});
