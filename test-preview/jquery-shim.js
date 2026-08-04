/**
 * Preview jQuery shim.
 *
 * The bambooo widgets use a global `jQuery`. This shim makes any bundled
 * dependency that does `import $ from 'jquery'` resolve to the SAME global
 * jQuery instance that the preview page loads via a <script> tag, avoiding a
 * second, isolated copy.
 */
const j = window.jQuery;

export default j;
export const jQuery = j;
export const $ = j;
