import {RangeFilter} from '../../../src/v2/Base/Content/Filter/RangeFilter';
import {FilterToolbar} from '../../../src/v2/Base/Content/Filter/FilterToolbar';

/**
 * A demo item type filtered in the tests.
 */
type Track = {name: string; bpm: number|null};

/**
 * RangeFilter
 */
describe('RangeFilter', (): void => {

    test('renders label + two number inputs and applies initial values', (): void => {
        const rf = new RangeFilter({
            label: 'BPM',
            min: 0,
            step: 0.5,
            valueMin: 120,
            valueMax: 130
        });

        const el = rf.getElement();

        expect(el.find('span').text()).toBe('BPM');
        expect(el.find('input[type="number"]').length).toBe(2);
        expect(rf.getMin()).toBe(120);
        expect(rf.getMax()).toBe(130);
    });

    test('matches respects open, one-sided and two-sided bounds', (): void => {
        const rf = new RangeFilter();

        // both bounds unset -> everything passes (incl. null value)
        expect(rf.matches(50)).toBe(true);
        expect(rf.matches(null)).toBe(true);

        rf.getElement().find('input').eq(0).val(100); // min = 100
        expect(rf.matches(99)).toBe(false);
        expect(rf.matches(100)).toBe(true);
        expect(rf.matches(null)).toBe(false); // missing value fails once a bound is set

        rf.getElement().find('input').eq(1).val(200); // max = 200
        expect(rf.matches(150)).toBe(true);
        expect(rf.matches(201)).toBe(false);
    });

    test('onChange fires on input; clear empties both bounds', (): void => {
        let calls = 0;
        const rf = new RangeFilter({
            onChange: (): void => {
                calls++;
            }
        });

        rf.getElement().find('input').eq(0).val(10).trigger('input');
        expect(calls).toBe(1);

        rf.clear();
        expect(rf.getMin()).toBeNull();
        expect(rf.getMax()).toBeNull();
    });

});

/**
 * FilterToolbar
 */
describe('FilterToolbar', (): void => {

    const items: Track[] = [
        {name: 'Alpha', bpm: 120},
        {name: 'Beta', bpm: 128},
        {name: 'Gamma', bpm: 140},
        {name: 'Delta', bpm: null}
    ];

    test('search + range filter combine, counter + onChange report the subset', (): void => {
        const bpm = new RangeFilter({label: 'BPM'});
        let last: Track[] = [];

        const toolbar = new FilterToolbar<Track>({
            searchPlaceholder: 'search',
            search: (item, term): boolean => item.name.toLowerCase().includes(term),
            items,
            onChange: (filtered): void => {
                last = filtered;
            },
            filters: [
                {
                    widget: bpm,
                    matches: (item): boolean => bpm.matches(item.bpm),
                    bind: (notify): void => bpm.setOnChange(notify),
                    reset: (): void => bpm.clear()
                }
            ]
        });

        // no filters -> all four, counter 4/4
        expect(last.length).toBe(4);
        expect(toolbar.getElement().find('.filter-toolbar-counter').text()).toBe('4/4');

        // range 125..135 -> only Beta (128); Gamma 140 out, Alpha 120 out, Delta null out
        bpm.getElement().find('input').eq(0).val(125).trigger('input');
        bpm.getElement().find('input').eq(1).val(135).trigger('input');
        expect(last.map((t): string => t.name)).toEqual(['Beta']);
        expect(toolbar.getElement().find('.filter-toolbar-counter').text()).toBe('1/4');

        // add a search term that excludes Beta -> empty
        toolbar.getElement().find('input[type="text"]').val('alpha').trigger('input');
        expect(last).toEqual([]);
        expect(toolbar.getElement().find('.filter-toolbar-counter').text()).toBe('0/4');
    });

    test('clear button resets search + filters', (): void => {
        const bpm = new RangeFilter();
        const toolbar = new FilterToolbar<Track>({
            search: (item, term): boolean => item.name.toLowerCase().includes(term),
            items,
            filters: [
                {
                    widget: bpm,
                    matches: (item): boolean => bpm.matches(item.bpm),
                    bind: (notify): void => bpm.setOnChange(notify),
                    reset: (): void => bpm.clear()
                }
            ]
        });

        bpm.getElement().find('input').eq(0).val(130).trigger('input');
        toolbar.getElement().find('input[type="text"]').val('zzz').trigger('input');
        expect(toolbar.getFiltered().length).toBe(0);

        toolbar.getElement().find('button').trigger('click');

        expect(bpm.getMin()).toBeNull();
        expect(toolbar.getElement().find('input[type="text"]').val()).toBe('');
        expect(toolbar.getFiltered().length).toBe(4);
    });

    test('counterFormat customizes the counter and clearButton:false hides it', (): void => {
        const toolbar = new FilterToolbar<Track>({
            items,
            clearButton: false,
            counterFormat: (visible, total): string => `${visible} of ${total} tracks`
        });

        expect(toolbar.getElement().find('button').length).toBe(0);
        expect(toolbar.getElement().find('.filter-toolbar-counter').text()).toBe('4 of 4 tracks');
    });

});
