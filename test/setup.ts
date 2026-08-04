/**
 * Jest global setup.
 *
 * The bambooo widgets reference a global `jQuery` (never imported per file), so
 * we expose jQuery and its `$` alias on the jsdom global before any test runs.
 */
import jquery from 'jquery';

const g = globalThis as unknown as {jQuery: typeof jquery; $: typeof jquery};

g.jQuery = jquery;
g.$ = jquery;
