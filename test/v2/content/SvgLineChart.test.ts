import {SvgLineChart} from '../../../src/v2/Base/Content/Charts/SvgLineChart';

/**
 * SvgLineChart
 */
describe('SvgLineChart', (): void => {

    test('renders line, area, dots, gridlines, reference and labels', (): void => {
        const chart = new SvgLineChart({
            data: [1, 3, 2],
            area: true,
            dots: true,
            pointLabels: true,
            yTicks: 3,
            xLabels: ['a', 'b', 'c'],
            reference: [2, 2, 2],
            format: (n): string => `${Math.round(n)}E`
        });

        expect(chart.getElement().is('div')).toBe(true);
        expect(chart.getElement().hasClass('svg-line-chart')).toBe(true);

        const svg = chart.getElement().find('svg');
        expect(svg.length).toBe(1);
        expect(svg.find('polyline').length).toBe(2); // main line + reference
        expect(svg.find('polygon').length).toBe(1);  // area
        expect(svg.find('circle').length).toBe(3);   // dots
        expect(svg.find('line').length).toBe(3);      // gridlines

        const texts = svg.find('text').map((_i, e): string => jQuery(e).text()).get();
        expect(texts).toContain('a');   // x label
        expect(texts).toContain('3E');  // point label for value 3
    });

    test('minimal chart: just a line, no extras', (): void => {
        const chart = new SvgLineChart({data: [5, 6, 4], yTicks: 0});

        const svg = chart.getElement().find('svg');
        expect(svg.find('polyline').length).toBe(1);
        expect(svg.find('polygon').length).toBe(0);
        expect(svg.find('circle').length).toBe(0);
        expect(svg.find('line').length).toBe(0);
    });

    test('empty data renders nothing', (): void => {
        const chart = new SvgLineChart({data: [1, 2, 3]});
        expect(chart.getElement().find('svg').length).toBe(1);

        chart.setData([]);
        expect(chart.getElement().find('svg').length).toBe(0);
    });

});
