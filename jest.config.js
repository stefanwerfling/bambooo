/**
 * Jest configuration for bambooo unit tests.
 *
 * - ts-jest compiles the TypeScript sources on the fly (matching tsconfig.json).
 * - jsdom provides a browser-like DOM so the jQuery based widgets can render.
 * - test/setup.ts exposes jQuery/$ as globals (the widgets use the global jQuery).
 * - moduleNameMapper strips the ".js" extension the sources use for relative
 *   (ESM style) imports so Jest resolves them to the ".ts" source files.
 */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    // Give jsdom a real origin so localStorage works (default about:blank throws).
    testEnvironmentOptions: {
        url: 'http://localhost/'
    },
    rootDir: '.',
    roots: [
        '<rootDir>/test'
    ],
    testMatch: [
        '**/*.test.ts'
    ],
    setupFilesAfterEnv: [
        '<rootDir>/test/setup.ts'
    ],
    moduleFileExtensions: [
        'ts',
        'js',
        'json'
    ],
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1'
    }
};
