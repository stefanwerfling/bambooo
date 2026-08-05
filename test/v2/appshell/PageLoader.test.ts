import {Wrapper} from '../../../src/v2/Base/Wrapper';
import {IBasePage} from '../../../src/v2/IBasePage';
import {ILang} from '../../../src/v2/Lang/ILang';
import {PageLoader} from '../../../src/v2/PageLoader';

/**
 * A tiny language pack for the test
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
        return 'en';
    }

    public l(content: string): string|null {
        return content;
    }

}

/**
 * A fake page implementing IBasePage
 */
class FakePage implements IBasePage {

    public loaded: number = 0;

    public setPageLoader(): void {}

    public getName(): string {
        return 'home';
    }

    public async loadContent(): Promise<void> {
        this.loaded++;
    }

    public async unloadContent(): Promise<void> {}

}

/**
 * PageLoader (wired)
 */
describe('PageLoader', (): void => {

    test('load() builds navbar + sidemenu, loads user and the page', async(): Promise<void> => {
        document.body.innerHTML = '<div class="app-wrapper"></div>';

        const wrapper = new Wrapper();

        let userLoaded = 0;
        let loggedOut = 0;

        const loader = PageLoader.getInstance({
            wrapper,
            logo: 'logo.png',
            title: 'App',
            lang: {default: 'en', list: [new FakeLang()]},
            navbar: {
                fullsize: true,
                logout: (): void => {
                    loggedOut++;
                }
            },
            user: {
                onload: (): void => {
                    userLoaded++;
                }
            },
            menu: [
                {name: 'home', title: 'Home', icon: 'fas fa-home', ref: FakePage},
                {name: 'admin', title: 'Admin', aclRight: 'admin', ref: FakePage}
            ],
            access: (right): boolean => right !== 'admin'
        });

        const page = new FakePage();
        await loader.load(page);

        // page + user loaded
        expect(page.loaded).toBe(1);
        expect(userLoaded).toBe(1);

        // sidemenu: only 'home' (admin denied by access)
        const menu = wrapper.getMainSidebar()!.getSidebar().getMenu()!;
        expect(menu.getUlElement().children('li.nav-item').length).toBe(1);
        expect(menu.getMenuItem('home')).not.toBeNull();
        expect(menu.getMenuItem('admin')).toBeNull();
        // 'home' is the active page
        expect(menu.getMenuItem('home')!.getLiElement().find('a.nav-link.active').length).toBe(1);

        // navbar right: language dropdown + fullscreen + logout button
        const right = wrapper.getNavbar()!.getRightNavbar();
        expect(right.getElement().find('a[data-bs-toggle="dropdown"]').length).toBe(1);
        expect(right.getElement().find('[data-lte-toggle="fullscreen"]').length).toBe(1);

        // logout wiring
        right.getElement().find('a.nav-link').last().trigger('click');
        expect(loggedOut).toBe(1);

        // navbar is built only once across loads
        await loader.load(new FakePage());
        expect(right.getElement().find('[data-lte-toggle="fullscreen"]').length).toBe(1);
    });

});
