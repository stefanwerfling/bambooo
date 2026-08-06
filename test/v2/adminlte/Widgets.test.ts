import {Timeline} from '../../../src/v2/Base/Content/Timeline/Timeline';
import {ProgressGroup} from '../../../src/v2/Base/Content/Progress/ProgressGroup';
import {Card} from '../../../src/v2/Base/Content/Card/Card';
import {CardToolAction, CardToolButton} from '../../../src/v2/Base/Content/Card/CardToolButton';
import {DirectChat} from '../../../src/v2/Base/Content/DirectChat/DirectChat';

/**
 * Timeline
 */
describe('Timeline', (): void => {

    test('renders time-labels + items; header without body is borderless', (): void => {
        const tl = new Timeline({
            entries: [
                {kind: 'label', label: '10 Feb', color: 'text-bg-danger'},
                {icon: 'fas fa-envelope', iconColor: 'text-bg-primary', time: '12:05', header: 'Email', body: 'Body text', footer: 'Foot'},
                {icon: 'fas fa-user', header: 'Friend request'}
            ]
        });

        const el = tl.getElement();

        expect(el.hasClass('timeline')).toBe(true);
        expect(el.find('.time-label span').text()).toBe('10 Feb');
        expect(el.find('.timeline-icon.fa-envelope').length).toBe(1);
        expect(el.find('.timeline-item .time').text()).toContain('12:05');
        expect(el.find('.timeline-body').first().text()).toBe('Body text');
        expect(el.find('.timeline-footer').length).toBe(1);
        // second item: header, no body -> no-border
        expect(el.find('.timeline-header.no-border').length).toBe(1);
    });

});

/**
 * ProgressGroup
 */
describe('ProgressGroup', (): void => {

    test('renders label/value/bar and clamps percent', (): void => {
        const pg = new ProgressGroup({label: 'Cart', value: '160/200', percent: 80, color: 'text-bg-primary'});
        const el = pg.getElement();

        expect(el.hasClass('progress-group')).toBe(true);
        expect(el.find('.progress-text').text()).toBe('Cart');
        expect(el.find('.float-end').text()).toBe('160/200');
        expect(el.find('.progress-bar').hasClass('text-bg-primary')).toBe(true);
        expect(el.find('.progress-bar')[0].style.width).toBe('80%');

        pg.setPercent(150);
        expect(el.find('.progress-bar')[0].style.width).toBe('100%');
        pg.setPercent(-10);
        expect(el.find('.progress-bar')[0].style.width).toBe('0%');
    });

});

/**
 * CardToolButton
 */
describe('CardToolButton', (): void => {

    test('renders the right data-lte-toggle + icons per action', (): void => {
        const collapse = new CardToolButton({action: CardToolAction.collapse});
        expect(collapse.getElement().attr('data-lte-toggle')).toBe('card-collapse');
        expect(collapse.getElement().find('[data-lte-icon="expand"]').length).toBe(1);
        expect(collapse.getElement().find('[data-lte-icon="collapse"]').length).toBe(1);

        const remove = new CardToolButton({action: CardToolAction.remove, title: 'Remove'});
        expect(remove.getElement().attr('data-lte-toggle')).toBe('card-remove');
        expect(remove.getElement().attr('title')).toBe('Remove');
        expect(remove.getElement().find('.fa-times').length).toBe(1);
    });

    test('Card.addToolButton appends to the card tools', (): void => {
        const card = new Card({title: 'X'});
        const btn = card.addToolButton(CardToolAction.maximize, 'Max');

        expect(btn).toBeInstanceOf(CardToolButton);
        expect(card.getToolsElement().find('[data-lte-toggle="card-maximize"]').length).toBe(1);
    });

});

/**
 * DirectChat
 */
describe('DirectChat', (): void => {

    test('renders a direct-chat card with messages (side-aware)', (): void => {
        const chat = new DirectChat({
            color: 'primary',
            messages: [
                {name: 'Alice', timestamp: '2:00', text: 'Hi', side: 'start'},
                {name: 'Me', timestamp: '2:05', text: 'Yo', side: 'end', image: '/a.png'}
            ]
        });

        const el = chat.getElement();

        expect(el.hasClass('direct-chat')).toBe(true);
        expect(el.hasClass('direct-chat-primary')).toBe(true);
        expect(el.find('.direct-chat-messages .direct-chat-msg').length).toBe(2);
        expect(el.find('.direct-chat-msg.end').length).toBe(1);
        expect(el.find('.direct-chat-msg.end .direct-chat-img').attr('src')).toBe('/a.png');
        expect(el.find('.direct-chat-text').first().text()).toBe('Hi');
    });

    test('input footer sends + clears on click', (): void => {
        let sent = '';
        const chat = new DirectChat({
            input: true,
            onSend: (text): void => {
                sent = text;
            }
        });

        const el = chat.getElement();
        const input = el.find('.card-footer input');
        input.val('  hello  ');
        el.find('.card-footer button').trigger('click');

        expect(sent).toBe('hello'); // trimmed
        expect(input.val()).toBe(''); // cleared
    });

});
