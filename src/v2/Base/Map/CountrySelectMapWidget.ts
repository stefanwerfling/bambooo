// jsvectormap ships no type declarations (see themustafaomar/jsvectormap#176),
// so the default import + the world-map side-effect import are ts-ignored and
// the used surface is typed locally via JsVectorMapInstance below.
// @ts-ignore
import JsVectorMap from 'jsvectormap';
// @ts-ignore
import 'jsvectormap/dist/maps/world.js';
import {Widget, WidgetOptions} from '../Widget.js';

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
    height?: string|number;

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
    focusOn?: {x: number; y: number; scale: number};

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
export class CountrySelectMapWidget extends Widget {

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
    protected _selected: Set<string> = new Set<string>();

    /**
     * selection change callback
     * @protected
     * @member {CountrySelectOnSelectedFn|null}
     */
    protected _onSelected: CountrySelectOnSelectedFn|null = null;

    /**
     * Constructor
     * @param {CountrySelectMapWidgetOptions} opt
     */
    public constructor(opt?: CountrySelectMapWidgetOptions) {
        let options: CountrySelectMapWidgetOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._element.css({
            width: '100%',
            height: `${options.height ?? 500}px`
        });

        if (options.onSelected !== undefined) {
            this._onSelected = options.onSelected;
        }

        this._map = new JsVectorMap({
            selector: this._element[0],
            map: options.map ?? 'world',
            regionsSelectable: options.regionsSelectable ?? true,
            zoomMin: options.zoomMin ?? 0.9,
            focusOn: options.focusOn ?? {
                x: 0.5,
                y: 0.5,
                scale: 0.9
            },
            onRegionClick: (_event: Event, code: string): void => {
                this._toggle(code);
                this._fire();
            }
        }) as JsVectorMapInstance;

        this._element.on('resize', (): void => {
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
    protected _toggle(code: string): void {
        if (this._selected.has(code)) {
            this._selected.delete(code);
        } else {
            this._selected.add(code);
        }

        this._map.setSelectedRegions(Array.from(this._selected));
    }

    /**
     * Fire the selection callback with the current selection.
     * @protected
     */
    protected _fire(): void {
        if (this._onSelected !== null) {
            this._onSelected(this.getSelectedCountries());
        }
    }

    /**
     * Return the selected country codes.
     * @returns {string[]}
     */
    public getSelectedCountries(): string[] {
        return Array.from(this._selected);
    }

    /**
     * Replace the whole selection (syncs the map + fires the callback).
     * @param {string[]} countries
     */
    public setSelectedCountries(countries: string[]): void {
        this._selected = new Set<string>(countries);
        this._map.setSelectedRegions(this.getSelectedCountries());
        this._fire();
    }

    /**
     * Add a country to the selection (syncs the map + fires the callback).
     * @param {string} code
     */
    public addSelectedCountry(code: string): void {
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
    public removeSelectedCountry(code: string): void {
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
    public setOnSelected(onSelected: CountrySelectOnSelectedFn|null): void {
        this._onSelected = onSelected;
    }

    /**
     * The underlying jsvectormap instance.
     * @returns {JsVectorMapInstance}
     */
    public getMap(): JsVectorMapInstance {
        return this._map;
    }

    /**
     * Recompute the map size (call after the container becomes visible/resizes).
     */
    public update(): void {
        this._map.updateSize();
    }

}
