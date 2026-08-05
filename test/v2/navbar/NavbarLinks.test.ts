import {LeftNavbarLink} from '../../../src/v2/Base/Navbar/LeftNavbarLink';
import {LeftNavbarPushmenu} from '../../../src/v2/Base/Navbar/LeftNavbarPushmenu';
import {NavbarLinkButton} from '../../../src/v2/Base/Navbar/NavbarLinkButton';
import {NavbarLinkFullsize} from '../../../src/v2/Base/Navbar/NavbarLinkFullsize';
import {NavbarLinkLanguage} from '../../../src/v2/Base/Navbar/NavbarLinkLanguage';
import {NavbarPosition} from '../../../src/v2/Base/Navbar/NavbarPosition';
import {ILang} from '../../../src/v2/Lang/ILang';

/**
 * A tiny language pack for the tests
 */
class FakeLang implements ILang {

    public getClassName(): string {
        return 'Lang_EN';
    }

    public getLangCode(): string {
        return 'en';
    }

    public getLangTitle(): string {
        return 'English';
    }

    public getCountryCode(): string {
        return 'us';
    }

    public l(content: string): string|null {
        return content;
    }

}

/**
 * Navbar links
 */
describe('Navbar links', (): void => {

    test('NavbarLinkButton renders an icon button and fires click', (): void => {
        const pos = new NavbarPosition();
        const clicks: number[] = [];
        const btn = new NavbarLinkButton(pos, 'fa-bell', (): void => {
            clicks.push(1);
        });

        expect(pos.getElement().is('ul')).toBe(true);
        expect(pos.getElement().hasClass('navbar-nav')).toBe(true);
        expect(pos.getElement().find('li.nav-item a.nav-link i.fa-bell').length).toBe(1);

        btn.getLiElement().find('a').trigger('click');
        expect(clicks.length).toBe(1);
    });

    test('Fullsize and Pushmenu widgets', (): void => {
        const pos = new NavbarPosition();
        new NavbarLinkFullsize(pos);
        new LeftNavbarPushmenu(pos);

        expect(pos.getElement().find('[data-lte-toggle="fullscreen"]').length).toBe(1);
        expect(pos.getElement().find('[data-widget="pushmenu"]').length).toBe(1);
    });

    test('LeftNavbarLink with icon and title', (): void => {
        const pos = new NavbarPosition();
        const link = new LeftNavbarLink(pos, 'Home', null, 'text-muted', 'fa fa-home');

        expect(link.getAElement().hasClass('text-muted')).toBe(true);
        expect(link.getAElement().text()).toContain('Home');
        expect(link.getAElement().find('i').length).toBe(1);
    });

    test('NavbarLinkLanguage uses a Bootstrap 5 dropdown', (): void => {
        const pos = new NavbarPosition();
        const lang = new NavbarLinkLanguage(pos);
        let picked: ILang|null = null;

        lang.addLang(new FakeLang(), (l): void => {
            picked = l;
        });

        expect(pos.getElement().find('a[data-bs-toggle="dropdown"]').length).toBe(1);
        expect(pos.getElement().find('.dropdown-menu.dropdown-menu-end .dropdown-item').length).toBe(1);

        pos.getElement().find('.dropdown-item').trigger('click');
        expect(picked).not.toBeNull();
    });

});
