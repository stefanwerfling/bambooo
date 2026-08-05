import {Map as OlMap, Overlay, View} from 'ol';
import {Coordinate} from 'ol/coordinate';
import {fromLonLat} from 'ol/proj';
import LayerSwitcher from 'ol-layerswitcher';
import {Widget, WidgetOptions} from '../Widget.js';
import {MapLayer} from './MapLayer.js';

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
type BsPopoverCtor = new(element: Element, options: unknown) => BsPopoverInstance;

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
    height?: string|number;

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
export class BaseMap extends Widget {

    /**
     * underlying OpenLayers map
     * @protected
     * @member {OlMap|undefined}
     */
    protected _map: OlMap|undefined;

    /**
     * layer switcher control
     * @protected
     * @member {LayerSwitcher|undefined}
     */
    protected _layerSwitcher: LayerSwitcher|undefined;

    /**
     * Popover anchor element. Lives outside the map container so it survives
     * container re-renders.
     * @protected
     * @member {JQuery}
     */
    protected _popoverAnchor: JQuery|undefined;

    /**
     * active popover instance
     * @protected
     * @member {BsPopoverInstance|undefined}
     */
    protected _popover: BsPopoverInstance|undefined;

    /**
     * map load options
     * @protected
     * @member {BaseMapLoadOptions}
     */
    protected _options: BaseMapLoadOptions = {};

    /**
     * Layer modules attached via {@link addLayer}. Tracked separately from the
     * OL layer collection so callers can detach by name and re-attach without
     * losing configuration.
     * @protected
     * @member {MapLayer[]}
     */
    protected _layers: MapLayer[] = [];

    /**
     * Layer modules passed to the constructor, drained into the map by
     * {@link load}.
     * @protected
     * @member {MapLayer[]}
     */
    protected _pendingLayers: MapLayer[] = [];

    /**
     * Constructor
     * @param {BaseMapOptions} opt
     */
    public constructor(opt?: BaseMapOptions) {
        let options: BaseMapOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLDivElement>('<div/>');

        super(options);

        this._options = {
            initialCenterLonLat: options.initialCenterLonLat,
            initialZoom: options.initialZoom,
            withLayerSwitcher: options.withLayerSwitcher,
            withPopover: options.withPopover
        };

        if (options.height !== undefined) {
            this.setHeight(options.height);
        }

        if (options.layers) {
            this._pendingLayers = options.layers;
        }

        if (options.autoLoad !== false) {
            this.load();
        }
    }

    /**
     * Create the underlying OL map + optional controls and attach the pending
     * layer modules. Must be called once before any other method (the
     * constructor calls it automatically unless `autoLoad` is false).
     * @param {BaseMapLoadOptions} options
     */
    public load(options?: BaseMapLoadOptions): void {
        if (options !== undefined) {
            this._options = options;
        }

        const centerLonLat = this._options.initialCenterLonLat ?? [11.030, 47.739];
        const zoom = this._options.initialZoom ?? 2.2;

        this._map = new OlMap({
            target: this._element[0],
            view: new View({
                center: fromLonLat(centerLonLat),
                zoom,
                multiWorld: true
            })
        });

        if (this._options.withPopover !== false) {
            this._createPopover();
        }

        if (this._options.withLayerSwitcher !== false) {
            this._mountLayerSwitcher();
        }

        const pending = this._pendingLayers;
        this._pendingLayers = [];

        for (const layer of pending) {
            this.addLayer(layer);
        }
    }

    /**
     * Tear down popover anchor + layers. The OL map itself is left for the
     * caller to drop.
     */
    public unload(): void {
        this.disposePopover(true);
        jQuery('.popover').remove();

        if (this._popoverAnchor) {
            this._popoverAnchor.remove();
            this._popoverAnchor = undefined;
        }

        for (const layer of this._layers) {
            layer.detach();
        }

        this._layers = [];
    }

    /**
     * Return the underlying OL Map, or undefined if {@link load} hasn't been
     * called yet.
     * @returns {OlMap|undefined}
     */
    public getOlMap(): OlMap|undefined {
        return this._map;
    }

    /**
     * Set the visible viewport. Pass a Coordinate already projected to the view
     * projection (EPSG:3857) — use `fromLonLat([lon, lat])` at the call site.
     * @param {Coordinate|null} viewCenter
     * @param {number} viewZoom
     */
    public setView(viewCenter: Coordinate|null = null, viewZoom: number = 12.5): void {
        if (!this._map) {
            return;
        }

        const center = viewCenter ?? fromLonLat([-17.3340221, 28.0525008]);

        this._map.setView(new View({
            center,
            zoom: viewZoom,
            multiWorld: true
        }));
    }

    /**
     * Set the element height (px). The OL map needs an explicit height to size
     * its canvas — without this the map renders 0 px tall.
     * @param {string|number} height
     */
    public setHeight(height: string|number): void {
        this._element.css({
            height: `${height}px`
        });
    }

    /**
     * Inform OL that the container size has changed (e.g. after a tab switch or
     * sidebar collapse). Cheap no-op when the map isn't loaded yet.
     */
    public updateSize(): void {
        this._map?.updateSize();
    }

    /**
     * Attach a layer module. Idempotent: re-attaching a layer that's already
     * registered (same {@link MapLayer.getName}) replaces it.
     * @param {MapLayer} layer
     */
    public addLayer(layer: MapLayer): void {
        if (!this._map) {
            return;
        }

        const existingIdx = this._layers.findIndex((l): boolean => l.getName() === layer.getName());

        if (existingIdx !== -1) {
            const existing = this._layers[existingIdx];
            existing.detach();
            this._layers.splice(existingIdx, 1);
        }

        layer.attachTo(this);
        this._layers.push(layer);

        this.refreshLayerSwitcher();
    }

    /**
     * Detach the layer registered under `name`. No-op if no such layer.
     * @param {string} name
     */
    public removeLayerByName(name: string): void {
        const idx = this._layers.findIndex((l): boolean => l.getName() === name);

        if (idx === -1) {
            return;
        }

        const [layer] = this._layers.splice(idx, 1);
        layer.detach();

        this.refreshLayerSwitcher();
    }

    /**
     * Lookup an attached layer by its registered name. Useful when a page needs
     * to forward a domain call onto a specific layer module.
     * @param {string} name
     * @returns {T|undefined}
     * @template T
     */
    public getLayerByName<T extends MapLayer = MapLayer>(name: string): T|undefined {
        return this._layers.find((l): boolean => l.getName() === name) as T|undefined;
    }

    /**
     * All currently attached layers in attach order.
     * @returns {MapLayer[]}
     */
    public getLayers(): MapLayer[] {
        return [...this._layers];
    }

    /**
     * Dispose the click-popover if one is currently open.
     * @param {boolean} andRemove
     */
    public disposePopover(andRemove: boolean = false): void {
        if (this._popover) {
            this._popover.dispose();

            if (andRemove && this._popoverAnchor) {
                this._popoverAnchor.remove();
            }

            this._popover = undefined;
        }
    }

    /**
     * Rebuild the LayerSwitcher control. Called after any add/remove so dynamic
     * layers always appear in the legend.
     */
    public refreshLayerSwitcher(): void {
        if (!this._map || this._options.withLayerSwitcher === false) {
            return;
        }

        if (this._layerSwitcher) {
            this._map.removeControl(this._layerSwitcher);
        }

        this._mountLayerSwitcher();
    }

    /**
     * Mount the LayerSwitcher control.
     * @protected
     */
    protected _mountLayerSwitcher(): void {
        if (!this._map) {
            return;
        }

        this._layerSwitcher = new LayerSwitcher({
            reverse: true,
            groupSelectStyle: 'group'
        });

        this._map.addControl(this._layerSwitcher);
    }

    /**
     * Return the Bootstrap 5 popover constructor if available.
     * @protected
     * @returns {BsPopoverCtor|undefined}
     */
    protected _getBsPopover(): BsPopoverCtor|undefined {
        return (window as unknown as {bootstrap?: {Popover?: BsPopoverCtor}}).bootstrap?.Popover;
    }

    /**
     * Wire the click/hover popover infrastructure. Looks up a `content`
     * property on the clicked feature and renders it as a Bootstrap 5 popover.
     * `content` may be a string or a function returning a string / DOM node.
     * @protected
     */
    protected _createPopover(): void {
        if (!this._map) {
            return;
        }

        this._popoverAnchor = jQuery('<div id="popup"></div>').appendTo(jQuery('body'));

        const overlay = new Overlay({
            element: this._popoverAnchor[0],
            offset: [10, 0],
            positioning: 'bottom-left'
        });

        this._map.addOverlay(overlay);

        this._map.on('click', (evt): void => {
            if (!this._map) {
                return;
            }

            const feature = this._map.forEachFeatureAtPixel(evt.pixel, (f): unknown => f);

            this.disposePopover();

            if (!feature) {
                return;
            }

            overlay.setPosition(evt.coordinate);

            const Popover = this._getBsPopover();

            if (!Popover || !this._popoverAnchor) {
                return;
            }

            this._popover = new Popover(this._popoverAnchor[0], {
                html: true,
                trigger: 'manual',
                content: (): string => {
                    const content = (feature as {get(key: string): unknown}).get('content');

                    if (typeof content === 'string') {
                        return content;
                    } else if (typeof content === 'function') {
                        const returnContent = content();

                        if (typeof returnContent === 'string') {
                            return returnContent;
                        } else if (typeof returnContent === 'object') {
                            return jQuery(returnContent as HTMLElement).html();
                        }
                    }

                    return 'None content found.';
                }
            });

            this._popover.show();
        });

        this._map.on('pointermove', (evt): void => {
            if (!this._map) {
                return;
            }

            const pixel = this._map.getEventPixel(evt.originalEvent);
            const hit = this._map.hasFeatureAtPixel(pixel);
            const target = this._map.getTarget();

            if (target && typeof target !== 'string' && 'style' in target) {
                (target as HTMLElement).style.cursor = hit ? 'pointer' : '';
            }
        });

        this._map.on('movestart', (): void => {
            this.disposePopover();
        });
    }

}
