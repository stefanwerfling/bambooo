"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountrySelectMapWidget = void 0;
// jsvectormap ships no type declarations (see themustafaomar/jsvectormap#176),
// so the default import + the world-map side-effect import are ts-ignored and
// the used surface is typed locally via JsVectorMapInstance below.
// @ts-ignore
const jsvectormap_1 = __importDefault(require("jsvectormap"));
// @ts-ignore
require("jsvectormap/dist/maps/world.js");
const Widget_js_1 = require("../Widget.js");
/**
 * CountrySelectMapWidget — a jsvectormap world map with multi-country
 * selection.
 *
 * `jsvectormap` is an optional peer dependency imported as a real ES module, so
 * (like the OpenLayers Map cluster) it must be present at build time. Not
 * jsdom-testable — verified via build + preview. Generalized from flyingfish's
 * IpAccessCountriesWidget.
 */
class CountrySelectMapWidget extends Widget_js_1.Widget {
    /**
     * jsvectormap instance
     * @protected
     * @member {JsVectorMapInstance}
     */
    _map;
    /**
     * selected country codes
     * @protected
     * @member {Set<string>}
     */
    _selected = new Set();
    /**
     * selection change callback
     * @protected
     * @member {CountrySelectOnSelectedFn|null}
     */
    _onSelected = null;
    /**
     * Constructor
     * @param {CountrySelectMapWidgetOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
        super(options);
        this._element.css({
            width: '100%',
            height: `${options.height ?? 500}px`
        });
        if (options.onSelected !== undefined) {
            this._onSelected = options.onSelected;
        }
        this._map = new jsvectormap_1.default({
            selector: this._element[0],
            map: options.map ?? 'world',
            regionsSelectable: options.regionsSelectable ?? true,
            zoomMin: options.zoomMin ?? 0.9,
            focusOn: options.focusOn ?? {
                x: 0.5,
                y: 0.5,
                scale: 0.9
            },
            onRegionClick: (_event, code) => {
                this._toggle(code);
                this._fire();
            }
        });
        this._element.on('resize', () => {
            this._map.updateSize();
        });
        if (options.selected !== undefined) {
            this.setSelectedCountries(options.selected);
        }
    }
    /**
     * Toggle a country in the selection and sync the map (no callback).
     * @param {string} code
     * @protected
     */
    _toggle(code) {
        if (this._selected.has(code)) {
            this._selected.delete(code);
        }
        else {
            this._selected.add(code);
        }
        this._map.setSelectedRegions(Array.from(this._selected));
    }
    /**
     * Fire the selection callback with the current selection.
     * @protected
     */
    _fire() {
        if (this._onSelected !== null) {
            this._onSelected(this.getSelectedCountries());
        }
    }
    /**
     * Return the selected country codes.
     * @returns {string[]}
     */
    getSelectedCountries() {
        return Array.from(this._selected);
    }
    /**
     * Replace the whole selection (syncs the map + fires the callback).
     * @param {string[]} countries
     */
    setSelectedCountries(countries) {
        this._selected = new Set(countries);
        this._map.setSelectedRegions(this.getSelectedCountries());
        this._fire();
    }
    /**
     * Add a country to the selection (syncs the map + fires the callback).
     * @param {string} code
     */
    addSelectedCountry(code) {
        if (!this._selected.has(code)) {
            this._selected.add(code);
            this._map.setSelectedRegions(this.getSelectedCountries());
            this._fire();
        }
    }
    /**
     * Remove a country from the selection (syncs the map + fires the callback).
     * @param {string} code
     */
    removeSelectedCountry(code) {
        if (this._selected.has(code)) {
            this._selected.delete(code);
            this._map.setSelectedRegions(this.getSelectedCountries());
            this._fire();
        }
    }
    /**
     * Set the selection change callback.
     * @param {CountrySelectOnSelectedFn|null} onSelected
     */
    setOnSelected(onSelected) {
        this._onSelected = onSelected;
    }
    /**
     * The underlying jsvectormap instance.
     * @returns {JsVectorMapInstance}
     */
    getMap() {
        return this._map;
    }
    /**
     * Recompute the map size (call after the container becomes visible/resizes).
     */
    update() {
        this._map.updateSize();
    }
}
exports.CountrySelectMapWidget = CountrySelectMapWidget;
