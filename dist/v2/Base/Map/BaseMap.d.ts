import { Map as OlMap } from 'ol';
import { Coordinate } from 'ol/coordinate';
import LayerSwitcher from 'ol-layerswitcher';
import { Widget, WidgetOptions } from '../Widget.js';
import { MapLayer } from './MapLayer.js';
/**
 * Bootstrap 5 popover instance (subset used here).
 */
type BsPopoverInstance = {
    show(): void;
    dispose(): void;
};
/**
 * Bootstrap 5 popover constructor (subset used here).
 */
type BsPopoverCtor = new (element: Element, options: unknown) => BsPopoverInstance;
/**
 * Map-specific load options (independent of the Widget/DOM options).
 */
export type BaseMapLoadOptions = {
    /**
     * Initial view center as [lon, lat] in EPSG:4326.
     * @member {[number, number]}
     */
    initialCenterLonLat?: [number, number];
    /**
     * Initial zoom level. Defaults to 2.2 (whole-world view).
     * @member {number}
     */
    initialZoom?: number;
    /**
     * If false, the LayerSwitcher control is not added. Default: true.
     * @member {boolean}
     */
    withLayerSwitcher?: boolean;
    /**
     * If false, the click/hover popover infrastructure is not wired.
     * Default: true.
     * @member {boolean}
     */
    withPopover?: boolean;
};
/**
 * BaseMap options
 */
export type BaseMapOptions = WidgetOptions & BaseMapLoadOptions & {
    /**
     * Explicit element height in px. The OL map needs a height to size its
     * canvas — without one the map renders 0 px tall.
     * @member {string|number}
     */
    height?: string | number;
    /**
     * Layer modules attached declaratively once the map has loaded.
     * @member {MapLayer[]}
     */
    layers?: MapLayer[];
    /**
     * If false, {@link load} is NOT called from the constructor (the caller
     * must call it after the element is in the DOM). Default: true.
     * @member {boolean}
     */
    autoLoad?: boolean;
};
/**
 * BaseMap — domain-free OpenLayers map shell.
 *
 * Owns the {@link OlMap} instance + a sane default view (WGS84 input,
 * EPSG:3857 display, multiWorld wrap), the {@link LayerSwitcher} control
 * (rebuilt every refresh so dynamically added layers always show up), a single
 * click/hover {@link Overlay} that turns into a Bootstrap popover when a feature
 * with a `content` property is clicked, and the registry of attached
 * {@link MapLayer} modules. Everything — view, controls, height and the layer
 * modules — is passable declaratively through the constructor options.
 */
export declare class BaseMap extends Widget {
    /**
     * underlying OpenLayers map
     * @protected
     * @member {OlMap|undefined}
     */
    protected _map: OlMap | undefined;
    /**
     * layer switcher control
     * @protected
     * @member {LayerSwitcher|undefined}
     */
    protected _layerSwitcher: LayerSwitcher | undefined;
    /**
     * Popover anchor element. Lives outside the map container so it survives
     * container re-renders.
     * @protected
     * @member {JQuery}
     */
    protected _popoverAnchor: JQuery | undefined;
    /**
     * active popover instance
     * @protected
     * @member {BsPopoverInstance|undefined}
     */
    protected _popover: BsPopoverInstance | undefined;
    /**
     * map load options
     * @protected
     * @member {BaseMapLoadOptions}
     */
    protected _options: BaseMapLoadOptions;
    /**
     * Layer modules attached via {@link addLayer}. Tracked separately from the
     * OL layer collection so callers can detach by name and re-attach without
     * losing configuration.
     * @protected
     * @member {MapLayer[]}
     */
    protected _layers: MapLayer[];
    /**
     * Layer modules passed to the constructor, drained into the map by
     * {@link load}.
     * @protected
     * @member {MapLayer[]}
     */
    protected _pendingLayers: MapLayer[];
    /**
     * Constructor
     * @param {BaseMapOptions} opt
     */
    constructor(opt?: BaseMapOptions);
    /**
     * Create the underlying OL map + optional controls and attach the pending
     * layer modules. Must be called once before any other method (the
     * constructor calls it automatically unless `autoLoad` is false).
     * @param {BaseMapLoadOptions} options
     */
    load(options?: BaseMapLoadOptions): void;
    /**
     * Tear down popover anchor + layers. The OL map itself is left for the
     * caller to drop.
     */
    unload(): void;
    /**
     * Return the underlying OL Map, or undefined if {@link load} hasn't been
     * called yet.
     * @returns {OlMap|undefined}
     */
    getOlMap(): OlMap | undefined;
    /**
     * Set the visible viewport. Pass a Coordinate already projected to the view
     * projection (EPSG:3857) — use `fromLonLat([lon, lat])` at the call site.
     * @param {Coordinate|null} viewCenter
     * @param {number} viewZoom
     */
    setView(viewCenter?: Coordinate | null, viewZoom?: number): void;
    /**
     * Set the element height (px). The OL map needs an explicit height to size
     * its canvas — without this the map renders 0 px tall.
     * @param {string|number} height
     */
    setHeight(height: string | number): void;
    /**
     * Inform OL that the container size has changed (e.g. after a tab switch or
     * sidebar collapse). Cheap no-op when the map isn't loaded yet.
     */
    updateSize(): void;
    /**
     * Attach a layer module. Idempotent: re-attaching a layer that's already
     * registered (same {@link MapLayer.getName}) replaces it.
     * @param {MapLayer} layer
     */
    addLayer(layer: MapLayer): void;
    /**
     * Detach the layer registered under `name`. No-op if no such layer.
     * @param {string} name
     */
    removeLayerByName(name: string): void;
    /**
     * Lookup an attached layer by its registered name. Useful when a page needs
     * to forward a domain call onto a specific layer module.
     * @param {string} name
     * @returns {T|undefined}
     * @template T
     */
    getLayerByName<T extends MapLayer = MapLayer>(name: string): T | undefined;
    /**
     * All currently attached layers in attach order.
     * @returns {MapLayer[]}
     */
    getLayers(): MapLayer[];
    /**
     * Dispose the click-popover if one is currently open.
     * @param {boolean} andRemove
     */
    disposePopover(andRemove?: boolean): void;
    /**
     * Rebuild the LayerSwitcher control. Called after any add/remove so dynamic
     * layers always appear in the legend.
     */
    refreshLayerSwitcher(): void;
    /**
     * Mount the LayerSwitcher control.
     * @protected
     */
    protected _mountLayerSwitcher(): void;
    /**
     * Return the Bootstrap 5 popover constructor if available.
     * @protected
     * @returns {BsPopoverCtor|undefined}
     */
    protected _getBsPopover(): BsPopoverCtor | undefined;
    /**
     * Wire the click/hover popover infrastructure. Looks up a `content`
     * property on the clicked feature and renders it as a Bootstrap 5 popover.
     * `content` may be a string or a function returning a string / DOM node.
     * @protected
     */
    protected _createPopover(): void;
}
export {};
