import * as fs from 'fs';
import * as path from 'path';
import {Lang} from '../../../src/v2/Lang/Lang';
import {LangPack} from '../../../src/v2/Lang/LangPack';
import {BAMBOOO_TEXTS_DE} from '../../../src/v2/Lang/Texts/BamboooTextsDe';
import {FormRenderer, FormFieldSpecType} from '../../../src/v2/Base/Content/Form/FormRenderer';
import {FormDesigner} from '../../../src/v2/Base/Content/Form/FormDesigner';

/**
 * Source files below a directory.
 * @param {string} dir
 * @returns {string[]}
 */
const sources = (dir: string): string[] => fs.readdirSync(dir, {withFileTypes: true}).flatMap((e: fs.Dirent): string[] => {
    const p = path.join(dir, e.name);

    if (e.isDirectory()) {
        return sources(p);
    }

    return p.endsWith('.ts') ? [p] : [];
});

/**
 * LangPack, Lang.t and the German texts of the components
 */
describe('LangPack', (): void => {

    beforeAll((): void => {
        Lang.init([
            new LangPack({className: 'Lang_EN', langCode: 'en', title: 'English', countryCode: 'US'}),
            new LangPack({className: 'Lang_DE', langCode: 'de', title: 'Deutsch', countryCode: 'DE', texts: [BAMBOOO_TEXTS_DE, {Save: 'Sichern', 'Hello %s': 'Hallo %s'}]})
        ]);
    });

    afterEach((): void => {
        Lang.use('Lang_EN');
    });

    test('merges dictionaries, later ones win, English keeps the source', (): void => {
        expect(Lang.use('Lang_XX')).toBe(false);
        expect(Lang.t('Save')).toBe('Save');
        expect(Lang.use('Lang_DE')).toBe(true);
        expect(Lang.t('Save')).toBe('Sichern');
        expect(Lang.t('Cancel')).toBe('Abbrechen');
        expect(Lang.t('Hello %s', 'Ute')).toBe('Hallo Ute');
        expect(Lang.t('unknown text')).toBe('unknown text');
        expect(Lang.getStore().map((l): string => l.getLangCode())).toEqual(['en', 'de']);
    });

    test('components use the current language', (): void => {
        Lang.use('Lang_DE');

        const form = new FormRenderer({fields: [{key: 'n', type: FormFieldSpecType.number, label: 'N', required: true, max: 3}]});

        expect(form.validate()[0].message).toBe('Pflichtfeld');
        form.setValues({n: 5});
        expect(form.validate()[0].message).toBe('Höchstens 3');
        expect(FormDesigner.check([{key: 'a', type: FormFieldSpecType.text, label: 'A'}, {key: 'a', type: FormFieldSpecType.text, label: 'B'}])[0].message)
        .toBe('der Schlüssel "a" ist doppelt');
        expect(FormDesigner.typeLabel('number')).toBe('Zahl');
        Lang.use('Lang_EN');
        expect(FormDesigner.typeLabel('number')).toBe('number');
    });

    test('every source text of the v2 components has a German translation', (): void => {
        const missing = new Set<string>();
        const dynamic = /Lang\.t\(`/u;

        for (const file of sources(path.join(__dirname, '../../../src/v2'))) {
            const text = fs.readFileSync(file, 'utf8');

            for (const m of text.matchAll(/Lang\.t\('((?:[^'\\]|\\.)*)'/gu)) {
                const source = m[1].replace(/\\'/gu, '\'').replace(/\\\\/gu, '\\');

                if (BAMBOOO_TEXTS_DE[source] === undefined) {
                    missing.add(`${path.basename(file)}: ${source}`);
                }
            }

            expect(dynamic.test(text) ? path.basename(file) : '').toMatch(/^(|FormDesigner\.ts|DashboardGrid\.ts)$/u);
        }

        // the dynamic ones
        for (const source of ['Min length', 'Max length', 'Min value', 'Max value', 'Max count', 'Size S', 'Size M', 'Size L']) {
            if (BAMBOOO_TEXTS_DE[source] === undefined) {
                missing.add(source);
            }
        }

        expect([...missing]).toEqual([]);
    });

});
