import {Card} from '../../../src/v2/Base/Content/Card/Card';
import {FormGroup} from '../../../src/v2/Base/Content/Form/FormGroup';
import {ILang} from '../../../src/v2/Lang/ILang';
import {Lang} from '../../../src/v2/Lang/Lang';
import {LangText} from '../../../src/v2/Lang/LangText';
import {LangText2} from '../../../src/v2/Lang/LangText2';

/**
 * A tiny English language pack for the tests.
 */
class LangEN implements ILang {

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
        return 'US';
    }

    public l(content: string): string|null {
        const map: {[k: string]: string} = {Save: 'Save', Close: 'Close', 'Hello %s': 'Hello %s'};

        return map[content] ?? null;
    }

}

/**
 * A tiny German language pack for the tests.
 */
class LangDE implements ILang {

    public getClassName(): string {
        return 'Lang_DE';
    }

    public getLangCode(): string {
        return 'de';
    }

    public getLangTitle(): string {
        return 'Deutsch';
    }

    public getCountryCode(): string {
        return 'DE';
    }

    public l(content: string): string|null {
        const map: {[k: string]: string} = {Save: 'Speichern', 'Hello %s': 'Hallo %s'};

        return map[content] ?? null;
    }

}

/**
 * LangText
 */
describe('LangText', (): void => {

    test('renders a translatable span', (): void => {
        const lt = new LangText({text: 'Hello'});

        expect(lt.getElement().is('span')).toBe(true);
        expect(lt.getElement().attr('lang')).toBe('1');
        expect(lt.getElement().attr('lang-value')).toBe('Hello');
        expect(lt.getElement().text()).toBe('Hello');
        expect(lt.getOriginalText()).toBe('Hello');
    });

    test('onClick fires', (): void => {
        let clicked = false;
        const lt = new LangText({text: 'x', onClick: (): void => {
            clicked = true;
        }});

        lt.getElement().trigger('click');

        expect(clicked).toBe(true);
    });

    test('addLangText appends a LangText or a plain string', (): void => {
        const target = jQuery('<div/>');

        LangText.addLangText(target, new LangText({text: 'A'}));
        expect(target.find('span[lang="1"]').length).toBe(1);

        LangText.addLangText(target, 'plain');
        expect(target.text()).toBe('plain');
        expect(target.find('span[lang="1"]').length).toBe(0);
    });

    test('works as a widget label/title (setter accepts a LangText)', (): void => {
        const group = new FormGroup({label: new LangText({text: 'Name'})});

        expect(group.getLabelElement().find('span[lang="1"]').length).toBe(1);
        expect(group.getLabelElement().text()).toBe('Name');

        const card = new Card({title: new LangText({text: 'Users'})});

        expect(card.getTitleElement().find('span[lang="1"]').length).toBe(1);
        expect(card.getTitleElement().text()).toBe('Users');
    });

});

/**
 * Lang
 */
describe('Lang', (): void => {

    beforeAll((): void => {
        Lang.init([new LangEN(), new LangDE()]);
    });

    test('translates with fallback to the default pack', (): void => {
        const lang = new Lang('Lang_DE');

        expect(lang.l('Save')).toBe('Speichern');
        expect(lang.l('Close')).toBe('Close'); // not in DE -> falls back to EN
        expect(lang.l('Unknown')).toBe('Unknown'); // nowhere -> returns content
    });

    test('lAll translates all [lang="1"] elements in a container', (): void => {
        const lang = new Lang('Lang_DE');
        const container = jQuery('<div/>');

        new LangText({text: 'Save'}).appendTo(container);
        lang.lAll(container);

        expect(container.find('span').text()).toBe('Speichern');
    });

    test('lAll applies sprintf params from LangText2', (): void => {
        const lang = new Lang('Lang_DE');
        const container = jQuery('<div/>');

        new LangText2({text: 'Hello %s', params: ['Welt']}).appendTo(container);
        lang.lAll(container);

        expect(container.find('span').text()).toBe('Hallo Welt');
    });

});
