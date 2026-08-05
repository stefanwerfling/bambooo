import moment from 'moment';
import {DateRangeButton} from '../../../src/v2/Base/Content/Form/DateRangeButton';

/**
 * DateRangeButton
 *
 * The daterangepicker jQuery plugin is not loaded under jsdom, so the popup
 * path is untested here; the render + label + setRange/clear/onChange logic
 * (which is plugin-independent) is covered.
 */
describe('DateRangeButton', (): void => {

    test('renders a button with icon + placeholder label + caret', (): void => {
        const btn = new DateRangeButton({label: 'Pick range'});
        const el = btn.getElement();

        expect(el.is('button')).toBe(true);
        expect(el.find('span.label').text()).toBe('Pick range');
        expect(el.find('i.fa-calendar-alt').length).toBe(1);
        expect(el.find('i.fa-caret-down').length).toBe(1);
    });

    test('caret:false omits the caret', (): void => {
        const btn = new DateRangeButton({caret: false});
        expect(btn.getElement().find('i.fa-caret-down').length).toBe(0);
    });

    test('setRange updates label + iso getters and fires onChange', (): void => {
        const seen: string[] = [];
        const btn = new DateRangeButton({
            format: 'YYYY-MM-DD',
            separator: ' to ',
            onChange: (s, e): void => {
                seen.push(`${s ? s.format('YYYY-MM-DD') : '-'}..${e ? e.format('YYYY-MM-DD') : '-'}`);
            }
        });

        btn.setRange(moment('2026-01-01'), moment('2026-01-31'));

        expect(btn.getElement().find('span.label').text()).toBe('2026-01-01 to 2026-01-31');
        expect(btn.getStartIso()).toBe('2026-01-01');
        expect(btn.getEndIso()).toBe('2026-01-31');
        expect(seen).toEqual(['2026-01-01..2026-01-31']);
    });

    test('value option applies an initial range', (): void => {
        const btn = new DateRangeButton({
            value: [moment('2026-06-01'), moment('2026-06-30')]
        });

        expect(btn.getStartIso()).toBe('2026-06-01');
        expect(btn.getEndIso()).toBe('2026-06-30');
    });

    test('clear resets to placeholder + null and fires onChange(null,null)', (): void => {
        let lastWasNull = false;
        const btn = new DateRangeButton({
            label: 'none',
            onChange: (s, e): void => {
                lastWasNull = s === null && e === null;
            }
        });

        btn.setRange(moment('2026-01-01'), moment('2026-01-02'));
        btn.clear();

        expect(btn.getStart()).toBeNull();
        expect(btn.getEnd()).toBeNull();
        expect(btn.getStartIso()).toBe('');
        expect(btn.getElement().find('span.label').text()).toBe('none');
        expect(lastWasNull).toBe(true);
    });

});
