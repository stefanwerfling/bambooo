/**
 * Preview bundle build.
 *
 * Bundles src/v2/TestV2.ts into a browser IIFE so the widgets can be rendered
 * and visually verified inside a real AdminLTE page (test-preview/index.html).
 * `jquery` is aliased to the shim so deps share the page's global jQuery.
 */
const path = require('path');
const esbuild = require('esbuild');

esbuild.build({
    entryPoints: [path.resolve(__dirname, '../src/v2/TestV2.ts')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2018',
    outfile: path.resolve(__dirname, 'bundle.js'),
    alias: {
        jquery: path.resolve(__dirname, 'jquery-shim.js')
    },
    logLevel: 'info'
}).catch((err) => {
    console.error(err);
    process.exit(1);
});
