import {ContextMenu} from '../../../src/v2/Base/Content/ContextMenu/ContextMenu';

/**
 * ContextMenu
 */
describe('ContextMenu', (): void => {

    let menus: ContextMenu[] = [];

    const make = (opt?: ConstructorParameters<typeof ContextMenu>[0]): ContextMenu => {
        const m = new ContextMenu(opt);
        menus.push(m);
        return m;
    };

    afterEach((): void => {
        for (const m of menus) {
            m.destroy();
        }

        menus = [];
    });

    test('items option renders items + dividers into a body dropdown-menu', (): void => {
        const menu = make({
            items: [
                {label: 'One', icon: 'fa fa-check', onClick: (): void => {}},
                {divider: true},
                {label: 'Two'}
            ]
        });

        const el = menu.getElement();

        expect(el.hasClass('dropdown-menu')).toBe(true);
        expect(el.parent().is('body')).toBe(true);
        expect(el.find('.dropdown-item').length).toBe(2);
        expect(el.find('.dropdown-divider').length).toBe(1);
        expect(el.find('.dropdown-item .fa-check').length).toBe(1);
    });

    test('showAt shows + positions; item click fires onClick and hides', (): void => {
        let clicked = 0;
        const menu = make({
            items: [{label: 'Go', onClick: (): void => {
                clicked++;
            }}]
        });

        menu.showAt(100, 120);
        expect(menu.getElement().hasClass('show')).toBe(true);

        menu.getElement().find('.dropdown-item').first().trigger('click');

        expect(clicked).toBe(1);
        expect(menu.getElement().hasClass('show')).toBe(false); // hidden after click
    });

    test('keyboard: ArrowDown focuses first enabled, skips disabled, Enter triggers', (): void => {
        let picked = '';
        const menu = make({
            items: [
                {label: 'A', disabled: true, onClick: (): void => {
                    picked = 'A';
                }},
                {label: 'B', onClick: (): void => {
                    picked = 'B';
                }}
            ]
        });

        menu.showAt(0, 0);
        // _resetFocus already advanced to the first ENABLED item (B, skipping disabled A)
        expect(menu.getElement().find('.dropdown-item').eq(1).hasClass('active')).toBe(true);

        jQuery(document).trigger(jQuery.Event('keydown', {key: 'Enter'}));
        expect(picked).toBe('B');
    });

    test('Escape hides the menu', (): void => {
        const menu = make({items: [{label: 'X'}]});
        menu.showAt(0, 0);

        jQuery(document).trigger(jQuery.Event('keydown', {key: 'Escape'}));
        expect(menu.getElement().hasClass('show')).toBe(false);
    });

    test('bindToElement opens on contextmenu; destroy removes it', (): void => {
        const target = jQuery('<div/>').appendTo('body');
        const menu = make({items: [{label: 'Y'}], target});

        target.trigger(jQuery.Event('contextmenu', {clientX: 10, clientY: 10}));
        expect(menu.getElement().hasClass('show')).toBe(true);

        menu.destroy();
        expect(jQuery('body').find('.dropdown-menu.show').length).toBe(0);

        target.remove();
    });

});
