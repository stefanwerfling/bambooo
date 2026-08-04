import {Progressbar, ProgressbarColor} from '../../../src/v2/Base/Content/Progress/Progressbar';

/**
 * Progressbar
 */
describe('Progressbar', (): void => {

    test('renders a progress bar with color and default label', (): void => {
        const bar = new Progressbar();

        expect(bar.getElement().is('span')).toBe(true);
        expect(bar.getElement().find('.progress').length).toBe(1);
        expect(bar.getElement().find('.progress-bar.bg-green').length).toBe(1);
        // percent label + text label
        expect(bar.getElement().find('small').length).toBe(2);
        expect(bar.getElement().find('small').last().text()).toContain('Complete');
    });

    test('applies the requested color', (): void => {
        const bar = new Progressbar({color: ProgressbarColor.blue});

        expect(bar.getElement().find('.progress-bar.bg-blue').length).toBe(1);
    });

    test('setPercent updates aria value, width and the percent label', (): void => {
        const bar = new Progressbar({percent: 0});

        bar.setPercent(50);

        const pbar = bar.getElement().find('.progress-bar');

        expect(pbar.attr('aria-valuenow')).toBe('50');
        expect((pbar[0] as HTMLElement).style.width).toBe('50%');
        expect(bar.getElement().find('small').first().text()).toBe('50%');
    });

    test('label null renders no labels', (): void => {
        const bar = new Progressbar({label: null});

        expect(bar.getElement().find('small').length).toBe(0);
    });

});
