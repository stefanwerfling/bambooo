import {ActionList} from '../../../src/v2/Base/Content/List/ActionList';
import {DashboardGrid, DashboardLayoutItem, DashboardSize} from '../../../src/v2/Base/Content/Dashboard/DashboardGrid';
import {StatTile} from '../../../src/v2/Base/Content/Dashboard/StatTile';
import {NavbarPosition} from '../../../src/v2/Base/Navbar/NavbarPosition';
import {NotificationBell} from '../../../src/v2/Base/Navbar/NotificationBell';

/**
 * StatTile, DashboardGrid, ActionList, NotificationBell
 */
describe('Dashboard parts', (): void => {

    test('StatTile shows value, trend and hint', (): void => {
        const clicks: number[] = [];
        const tile = new StatTile({label: 'Processes', value: 1234, icon: 'fa-solid fa-gears', trend: {delta: -3, text: 'vs. yesterday'}, onClick: (): void => {
            clicks.push(1);
        }});
        const el = tile.getElement();

        expect(el.hasClass('bambooo-stat-tile')).toBe(true);
        expect(el.find('.fs-2').text()).toBe((1234).toLocaleString());
        expect(el.text()).toContain('vs. yesterday');
        expect(el.find('.text-danger').text()).toBe('-3');

        tile.setTrend({delta: 12.34, percent: true, good: 'down'});
        expect(el.find('.text-danger').text()).toBe('+12.3%');
        tile.setTrend(null);
        expect(el.find('.text-danger').length).toBe(0);
        tile.getSlot().append('<svg/>');
        expect(el.find('.bambooo-stat-tile-slot svg').length).toBe(1);
        el.trigger('click');
        expect(clicks).toEqual([1]);
    });

    test('DashboardGrid orders, resizes and reports the layout', (): void => {
        const changes: DashboardLayoutItem[][] = [];
        const grid = new DashboardGrid({
            items: [
                {id: 'a', size: DashboardSize.S, content: jQuery('<div>A</div>')},
                {id: 'b', content: new StatTile({label: 'B'})},
                {id: 'c', size: DashboardSize.L, content: jQuery('<div>C</div>')}
            ],
            onLayoutChange: (layout): void => {
                changes.push(layout);
            }
        });

        expect(grid.getLayout()).toEqual([{id: 'a', size: 'S'}, {id: 'b', size: 'M'}, {id: 'c', size: 'L'}]);
        expect(document.getElementById(DashboardGrid.STYLE_ID)).not.toBeNull();

        grid.move('a', 1);
        expect(grid.getLayout().map((l): string => l.id)).toEqual(['b', 'a', 'c']);
        grid.move('b', -1);
        expect(changes.length).toBe(1);

        grid.getElement().find('[data-id="c"] [data-size="M"]').trigger('click');
        expect(changes[1]).toEqual([{id: 'b', size: 'M'}, {id: 'a', size: 'S'}, {id: 'c', size: 'M'}]);

        grid.setLayout([{id: 'c', size: 'S'}, {id: 'x', size: 'L'}, {id: 'b', size: 'L'}]);
        expect(grid.getLayout()).toEqual([{id: 'c', size: 'S'}, {id: 'b', size: 'L'}, {id: 'a', size: 'S'}]);

        grid.setEditable(true);
        expect(grid.getElement().hasClass('bambooo-dashboard-editing')).toBe(true);
        grid.removeItem('a');
        expect(grid.getLayout().length).toBe(2);
    });

    test('ActionList renders items, actions and the empty state', (): void => {
        const log: string[] = [];
        const list = new ActionList({emptyText: 'Nothing to do'});

        expect(list.getElement().find('.bambooo-empty-state').is(':visible') || list.getElement().find('.bambooo-empty-state').css('display') !== 'none').toBe(true);

        list.setItems([
            {id: '1', title: 'Approve', subtitle: 'Leave', badges: [{text: 'open'}], meta: 'overdue', metaAlert: true, onClick: (): void => {
                log.push('open 1');
            }, actions: [{title: 'Claim', icon: 'fa-solid fa-hand', onClick: (): void => {
                log.push('claim 1');
            }}]},
            {id: '2', title: '<b>x</b>'}
        ]);

        const el = list.getElement();

        expect(el.find('.list-group-item').length).toBe(2);
        expect(el.find('[data-id="2"]').text()).toContain('<b>x</b>');
        expect(el.find('.text-danger').text()).toBe('overdue');
        el.find('[data-id="1"] button').trigger('click');
        el.find('[data-id="1"]').trigger('click');
        expect(log).toEqual(['claim 1', 'open 1']);
        expect(el.find('.bambooo-empty-state').css('display')).toBe('none');
    });

    test('NotificationBell counts and loads items on open', async(): Promise<void> => {
        const position = new NavbarPosition();
        const log: string[] = [];
        const bell = new NotificationBell(position, {
            header: 'Newest',
            footer: {title: 'All', onClick: (): void => {
                log.push('all');
            }},
            load: async() => [{id: 't1', title: 'Task 1', onClick: (): void => {
                log.push('t1');
            }}]
        });
        const el = bell.getElement();

        bell.setCount(0);
        expect(el.find('.badge').hasClass('d-none')).toBe(true);
        bell.setCount(120, true);
        expect(el.find('.badge').text()).toBe('99+');
        expect(el.find('.badge').hasClass('text-bg-danger')).toBe(true);

        await bell.open();
        expect(bell.isOpen()).toBe(true);
        expect(el.find('.dropdown-header').text()).toBe('Newest');
        el.find('[data-id="t1"]').trigger('click');
        expect(log).toEqual(['t1']);
        expect(bell.isOpen()).toBe(false);

        await bell.open();
        el.find('.dropdown-footer').trigger('click');
        expect(log).toEqual(['t1', 'all']);
        bell.destroy();
        expect(position.getElement().find('.bambooo-notification-bell').length).toBe(0);
    });

});
