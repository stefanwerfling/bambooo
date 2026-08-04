import {Wrapper} from '../../../src/v2/Base/Wrapper';
import {BasePage} from '../../../src/v2/BasePage';
import {PageLoader} from '../../../src/v2/PageLoader';

/**
 * A real page that renders into the content wrapper
 */
class MyPage extends BasePage {

    protected override _name: string = 'mypage';

    public override async loadContent(): Promise<void> {
        this.setTitle('My Page');
        this.getContent().getContentFluidElement().append('<div class="hello">Hi</div>');
    }

}

/**
 * BasePage content area
 */
describe('BasePage content area', (): void => {

    test('a page renders its title + content into the wrapper content area', async(): Promise<void> => {
        document.body.innerHTML = '<div class="wrapper"></div>';

        const wrapper = new Wrapper();
        const loader = PageLoader.getInstance({wrapper});

        await loader.load(new MyPage());

        // the wrapper built a content-wrapper with header + content section
        expect(jQuery('.wrapper > .content-wrapper').length).toBe(1);
        expect(jQuery('.content-wrapper > .content-header').length).toBe(1);
        expect(jQuery('.content-wrapper > section.content').length).toBe(1);

        // the page set the title and rendered content
        expect(jQuery('.content-wrapper .content-header #ch_title h1').text()).toBe('My Page');
        expect(jQuery('.content-wrapper section.content .container-fluid .hello').text()).toBe('Hi');
    });

    test('getContentWrapper is cached on the wrapper', (): void => {
        document.body.innerHTML = '<div class="wrapper"></div>';

        const wrapper = new Wrapper();

        expect(wrapper.getContentWrapper()).toBe(wrapper.getContentWrapper());
    });

});
