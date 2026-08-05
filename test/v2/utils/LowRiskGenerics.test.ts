import {InputGroup} from '../../../src/v2/Base/Content/Form/InputGroup';
import {LocalStorageStore} from '../../../src/v2/Base/Utils/LocalStorageStore';

/**
 * InputGroup
 */
describe('InputGroup', (): void => {

    test('renders a .input-group with children', (): void => {
        const group = new InputGroup({
            children: [jQuery('<span class="input-group-text">@</span>')]
        });

        expect(group.getElement().is('div')).toBe(true);
        expect(group.getElement().hasClass('input-group')).toBe(true);
        expect(group.getElement().find('.input-group-text').length).toBe(1);
    });

});

/**
 * LocalStorageStore
 */
describe('LocalStorageStore', (): void => {

    beforeEach((): void => {
        try {
            localStorage.clear();
        } catch (e) {
            // ignore
        }
    });

    test('default, set, persist and reload', (): void => {
        const store = new LocalStorageStore<number>('k.count', 0);

        expect(store.get()).toBe(0);

        store.set(5);
        expect(store.get()).toBe(5);
        expect(JSON.parse(localStorage.getItem('k.count') ?? 'null')).toBe(5);

        const store2 = new LocalStorageStore<number>('k.count', 0);
        expect(store2.get()).toBe(5);
    });

    test('validate rejects an invalid persisted value', (): void => {
        localStorage.setItem('k.v', JSON.stringify('bad'));

        const store = new LocalStorageStore<number>('k.v', 0, (raw): raw is number => typeof raw === 'number');
        expect(store.get()).toBe(0);
    });

    test('subscribe / update / unsubscribe / clear', (): void => {
        const store = new LocalStorageStore<string>('k.s', 'a');
        const vals: string[] = [];

        const unsub = store.subscribe((v): void => {
            vals.push(v);
        });

        store.set('b');
        store.update((c): string => `${c}c`);
        expect(store.get()).toBe('bc');
        expect(vals).toEqual(['b', 'bc']);

        unsub();
        store.set('x');
        expect(vals).toEqual(['b', 'bc']); // no notification after unsubscribe

        store.clear();
        expect(store.get()).toBe('a');
        expect(localStorage.getItem('k.s')).toBeNull();
    });

});
