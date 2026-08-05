import {LazyTableBody} from '../../../src/v2/Base/Content/Table/LazyTableBody';

/**
 * LazyTableBody
 */
describe('LazyTableBody', (): void => {

    test('renders in chunks and appends more on scroll', (): void => {
        const tbody = jQuery<HTMLTableSectionElement>('<tbody/>');
        const items = Array.from({length: 200}, (_v, i): number => i);

        const lazy = new LazyTableBody<number>({
            tbody,
            items,
            chunkSize: 50,
            renderRow: (n): HTMLElement => {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${n}</td>`;
                return tr;
            }
        });

        expect(tbody.children('tr').length).toBe(50);
        expect(lazy.getRenderedCount()).toBe(50);
        expect(lazy.getItemCount()).toBe(200);

        // jsdom has no layout (rects are 0), so a scroll always advances a chunk
        window.dispatchEvent(new Event('scroll'));
        expect(tbody.children('tr').length).toBe(100);

        window.dispatchEvent(new Event('scroll'));
        window.dispatchEvent(new Event('scroll'));
        expect(tbody.children('tr').length).toBe(200);

        // nothing more to render
        window.dispatchEvent(new Event('scroll'));
        expect(tbody.children('tr').length).toBe(200);

        // destroy removes the listener
        lazy.destroy();
        lazy.setItems(Array.from({length: 300}, (_v, i): number => i));
        window.dispatchEvent(new Event('scroll'));
        expect(tbody.children('tr').length).toBe(50); // first chunk only, no scroll growth
    });

    test('renderRow may return a JQuery row', (): void => {
        const tbody = jQuery<HTMLTableSectionElement>('<tbody/>');

        const lazy = new LazyTableBody<string>({
            tbody,
            items: ['a', 'b'],
            renderRow: (s): JQuery => jQuery(`<tr><td>${s}</td></tr>`)
        });

        expect(tbody.children('tr').length).toBe(2);
        expect(tbody.text()).toBe('ab');

        lazy.destroy();
    });

});
