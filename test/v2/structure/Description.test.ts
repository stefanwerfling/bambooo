import {DescriptionBlock, DescriptionBlockBorder} from '../../../src/v2/Base/Content/Description/DescriptionBlock';
import {DescriptionList, DescriptionListType} from '../../../src/v2/Base/Content/Description/DescriptionList';
import {DescriptionListEntryType} from '../../../src/v2/Base/Content/Description/DescriptionListEntry';

/**
 * DescriptionBlock
 */
describe('DescriptionBlock', (): void => {

    test('renders header and text with the Bootstrap 5 border class', (): void => {
        const block = new DescriptionBlock({header: 'H', text: 'T'});

        expect(block.getElement().hasClass('description-block')).toBe(true);
        expect(block.getElement().hasClass('border-end')).toBe(true);
        expect(block.getElement().find('.description-header').text()).toBe('H');
        expect(block.getElement().find('.description-text').text()).toBe('T');
    });

    test('border none omits the border class', (): void => {
        const block = new DescriptionBlock({border: DescriptionBlockBorder.none});

        expect(block.getElement().hasClass('border-end')).toBe(false);
    });

});

/**
 * DescriptionList
 */
describe('DescriptionList', (): void => {

    test('horizontal list is a dl.row and entries get responsive columns', (): void => {
        const list = new DescriptionList({type: DescriptionListType.horizontal});

        expect(list.getElement().is('dl')).toBe(true);
        expect(list.getElement().hasClass('row')).toBe(true);

        const entry = list.createEntry(DescriptionListEntryType.col_4_8);
        entry.setLabel('Status');

        expect(list.getElement().children('dt.col-sm-4').length).toBe(1);
        expect(list.getElement().children('dd.col-sm-8').length).toBe(1);
        expect(list.getElement().find('dt').text()).toBe('Status');
    });

});
