import {LineChart} from '../../../src/v2/Base/Content/Charts/LineChart';
import {LineChartInteractiv} from '../../../src/v2/Base/Content/Charts/LineChartInteractiv';
import {PieChart} from '../../../src/v2/Base/Content/Charts/PieChart';
import {SparkLine} from '../../../src/v2/Base/Content/Charts/SparkLine';
import {FileUpload} from '../../../src/v2/Base/Content/Form/FileUpload';
import {Summernote} from '../../../src/v2/Base/Content/Form/Summernote';

/**
 * Charts
 */
describe('Charts', (): void => {

    test('LineChart is a sized canvas', (): void => {
        const chart = new LineChart({height: 200});
        const style = (chart.getElement().attr('style') ?? '').toLowerCase();

        expect(chart.getElement().is('canvas')).toBe(true);
        expect(style).toContain('height: 200px');
    });

    test('PieChart is a sized canvas', (): void => {
        const chart = new PieChart({height: 300, width: 300});
        const style = (chart.getElement().attr('style') ?? '').toLowerCase();

        expect(chart.getElement().is('canvas')).toBe(true);
        expect(style).toContain('width: 300px');
    });

    test('SparkLine collects data and prints without a library', (): void => {
        const spark = new SparkLine();

        expect(spark.getElement().is('div')).toBe(true);

        spark.addData(1);
        spark.addData(2);

        // Sparkline library is absent -> guarded, must not throw
        expect((): void => spark.print()).not.toThrow();
    });

    test('LineChartInteractiv renders a sized div and updateData is safe without Flot', (): void => {
        const chart = new LineChartInteractiv({height: 120});
        const style = (chart.getElement().attr('style') ?? '').toLowerCase();

        expect(chart.getElement().is('div')).toBe(true);
        expect(style).toContain('height: 120px');
        expect((): void => chart.updateData([1, 2, 3])).not.toThrow();
    });

});

/**
 * Summernote
 */
describe('Summernote', (): void => {

    test('is a textarea; guarded when the plugin is absent', (): void => {
        const editor = new Summernote({placeholder: 'Write...'});

        expect(editor.getElement().is('textarea')).toBe(true);
        expect(editor.isEnable()).toBe(true);
        expect(editor.isReadOnly()).toBe(false);
        expect(editor.getValue()).toBe('');
    });

});

/**
 * FileUpload
 */
describe('FileUpload', (): void => {

    test('is a Card with an action row in the body', (): void => {
        const upload = new FileUpload({title: 'Upload'});

        expect(upload.getElement().hasClass('card')).toBe(true);
        expect(upload.getTitleElement().text()).toBe('Upload');
        expect(upload.getBodyElement().find('.row').length).toBe(1);
        expect(upload.getBodyElement().find('.row .col-lg-6').length).toBe(1);
    });

});
