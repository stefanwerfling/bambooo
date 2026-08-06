import {Badge, BadgeType} from '../../../src/v2/Base/Content/Badge/Badge';

/**
 * Badge
 */
describe('Badge', (): void => {

    test('renders a span with the base badge class', (): void => {
        const badge = new Badge();

        expect(badge.getElement().is('span')).toBe(true);
        expect(badge.getElement().hasClass('badge')).toBe(true);
    });

    test('uses success type by default', (): void => {
        const badge = new Badge();

        expect(badge.getElement().hasClass('text-bg-success')).toBe(true);
    });

    test('applies the requested type', (): void => {
        const badge = new Badge({type: BadgeType.danger});

        expect(badge.getElement().hasClass('text-bg-danger')).toBe(true);
        expect(badge.getElement().hasClass('text-bg-success')).toBe(false);
    });

    test('sets and returns the text', (): void => {
        const badge = new Badge({text: 'Hello'});

        expect(badge.getText()).toBe('Hello');

        badge.setText('World');

        expect(badge.getText()).toBe('World');
    });

    test('a color type is rendered as a background color, not a class', (): void => {
        const badge = new Badge({type: BadgeType.color_cream_red});
        const style = (badge.getElement().attr('style') ?? '').toLowerCase();

        expect(style).toContain('background');
        expect(badge.getElement().hasClass(`${BadgeType.color_cream_red}`)).toBe(false);
    });

});
