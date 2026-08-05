import 'jsvectormap/dist/maps/world.js';
import { Widget, WidgetOptions } from '../Widget.js';
/**
 * Fired with the current selection whenever it changes.
 */
export type CountrySelectOnSelectedFn = (selected: string[]) => void;
/**
 * The subset of the jsvectormap instance API this widget uses.
 */
type JsVectorMapInstance = {
    setSelectedRegions(regions: string[]): void;
    clearSelectedRegions(): void;
    updateSize(): void;
    destroy(): void;
};
/**
 * CountrySelectMapWidget options
 */
export type CountrySelectMapWidgetOptions = WidgetOptions & {
    /**
     * jsvectormap map name. Default: 'world' (registered via the world-map
     * side-effect import).
     * @member {string}
     */
    map?: string;
    /**
     * Element height in px. Default: 500.
     * @member {string|number}
     */
    height?: string | number;
    /**
     * Whether regions are selectable. Default: true.
     * @member {boolean}
     */
    regionsSelectable?: boolean;
    /**
     * Minimum zoom. Default: 0.9.
     * @member {number}
     */
    zoomMin?: number;
    /**
     * Initial focus. Default: `{x: 0.5, y: 0.5, scale: 0.9}`.
     * @member {{x: number; y: number; scale: number}}
     */
    focusOn?: {
        x: number;
        y: number;
        scale: number;
    };
    /**
     * Initially selected country codes.
     * @member {string[]}
     */
    selected?: string[];
    /**
     * Selection change callback.
     * @member {CountrySelectOnSelectedFn}
     */
    onSelected?: CountrySelectOnSelectedFn;
};
/**
 * CountrySelectMapWidget — a jsvectormap world map with multi-country
 * selection.
 *
 * `jsvectormap` is an optional peer dependency imported as a real ES module, so
 * (like the OpenLayers Map cluster) it must be present at build time. Not
 * jsdom-testable — verified via build + preview. Generalized from flyingfish's
 * IpAccessCountriesWidget.
 */
export declare class CountrySelectMapWidget extends Widget {
    /**
     * jsvectormap instance
     * @protected
     * @member {JsVectorMapInstance}
     */
    protected _map: JsVectorMapInstance;
    /**
     * selected country codes
     * @protected
     * @member {Set<string>}
     */
    protected _selected: Set<string>;
    /**
     * selection change callback
     * @protected
     * @member {CountrySelectOnSelectedFn|null}
     */
    protected _onSelected: CountrySelectOnSelectedFn | null;
    /**
     * Constructor
     * @param {CountrySelectMapWidgetOptions} opt
     */
    constructor(opt?: CountrySelectMapWidgetOptions);
    /**
     * Toggle a country in the selection and sync the map (no callback).
     * @param {string} code
     * @protected
     */
    protected _toggle(code: string): void;
    /**
     * Fire the selection callback with the current selection.
     * @protected
     */
    protected _fire(): void;
    /**
     * Return the selected country codes.
     * @returns {string[]}
     */
    getSelectedCountries(): string[];
    /**
     * Replace the whole selection (syncs the map + fires the callback).
     * @param {string[]} countries
     */
    setSelectedCountries(countries: string[]): void;
    /**
     * Add a country to the selection (syncs the map + fires the callback).
     * @param {string} code
     */
    addSelectedCountry(code: string): void;
    /**
     * Remove a country from the selection (syncs the map + fires the callback).
     * @param {string} code
     */
    removeSelectedCountry(code: string): void;
    /**
     * Set the selection change callback.
     * @param {CountrySelectOnSelectedFn|null} onSelected
     */
    setOnSelected(onSelected: CountrySelectOnSelectedFn | null): void;
    /**
     * The underlying jsvectormap instance.
     * @returns {JsVectorMapInstance}
     */
    getMap(): JsVectorMapInstance;
    /**
     * Recompute the map size (call after the container becomes visible/resizes).
     */
    update(): void;
}
export {};
