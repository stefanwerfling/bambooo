import {Card, CardType} from '../../../src/v2/Base/Content/Card/Card';

/**
 * Card
 */
describe('Card', (): void => {

    test('renders card with header, title and body', (): void => {
        const card = new Card({title: 'Users'});

        expect(card.getElement().hasClass('card')).toBe(true);
        expect(card.getElement().children('.card-header').length).toBe(1);
        expect(card.getElement().children('.card-body').length).toBe(1);
        expect(card.getTitleElement().text()).toBe('Users');
    });

    test('applies the card type', (): void => {
        const card = new Card({cardType: CardType.primary});

        expect(card.getElement().hasClass('card-primary')).toBe(true);
    });

    test('footer is created lazily', (): void => {
        const card = new Card();

        expect(card.getElement().children('.card-footer').length).toBe(0);

        card.getFooterElement();

        expect(card.getElement().children('.card-footer').length).toBe(1);
    });

    test('loading overlay toggles', (): void => {
        const card = new Card();
        const overlay = card.getMainElement().find('.overlay')[0] as HTMLElement;

        expect(overlay.style.display).toBe('none');

        card.showLoading();

        expect(overlay.style.display).not.toBe('none');
    });

});
