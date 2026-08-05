"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseMap = void 0;
const ol_1 = require("ol");
const proj_1 = require("ol/proj");
const ol_layerswitcher_1 = __importDefault(require("ol-layerswitcher"));
const Widget_js_1 = require("../Widget.js");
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
class BaseMap extends Widget_js_1.Widget {
    /**
     * underlying OpenLayers map
     * @protected
     * @member {OlMap|undefined}
     */
    _map;
    /**
     * layer switcher control
     * @protected
     * @member {LayerSwitcher|undefined}
     */
    _layerSwitcher;
    /**
     * Popover anchor element. Lives outside the map container so it survives
     * container re-renders.
     * @protected
     * @member {JQuery}
     */
    _popoverAnchor;
    /**
     * active popover instance
     * @protected
     * @member {BsPopoverInstance|undefined}
     */
    _popover;
    /**
     * map load options
     * @protected
     * @member {BaseMapLoadOptions}
     */
    _options = {};
    /**
     * Layer modules attached via {@link addLayer}. Tracked separately from the
     * OL layer collection so callers can detach by name and re-attach without
     * losing configuration.
     * @protected
     * @member {MapLayer[]}
     */
    _layers = [];
    /**
     * Layer modules passed to the constructor, drained into the map by
     * {@link load}.
     * @protected
     * @member {MapLayer[]}
     */
    _pendingLayers = [];
    /**
     * Constructor
     * @param {BaseMapOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<div/>');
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
    load(options) {
        if (options !== undefined) {
            this._options = options;
        }
        const centerLonLat = this._options.initialCenterLonLat ?? [11.030, 47.739];
        const zoom = this._options.initialZoom ?? 2.2;
        this._map = new ol_1.Map({
            target: this._element[0],
            view: new ol_1.View({
                center: (0, proj_1.fromLonLat)(centerLonLat),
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
    unload() {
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
    getOlMap() {
        return this._map;
    }
    /**
     * Set the visible viewport. Pass a Coordinate already projected to the view
     * projection (EPSG:3857) — use `fromLonLat([lon, lat])` at the call site.
     * @param {Coordinate|null} viewCenter
     * @param {number} viewZoom
     */
    setView(viewCenter = null, viewZoom = 12.5) {
        if (!this._map) {
            return;
        }
        const center = viewCenter ?? (0, proj_1.fromLonLat)([-17.3340221, 28.0525008]);
        this._map.setView(new ol_1.View({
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
    setHeight(height) {
        this._element.css({
            height: `${height}px`
        });
    }
    /**
     * Inform OL that the container size has changed (e.g. after a tab switch or
     * sidebar collapse). Cheap no-op when the map isn't loaded yet.
     */
    updateSize() {
        this._map?.updateSize();
    }
    /**
     * Attach a layer module. Idempotent: re-attaching a layer that's already
     * registered (same {@link MapLayer.getName}) replaces it.
     * @param {MapLayer} layer
     */
    addLayer(layer) {
        if (!this._map) {
            return;
        }
        const existingIdx = this._layers.findIndex((l) => l.getName() === layer.getName());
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
    removeLayerByName(name) {
        const idx = this._layers.findIndex((l) => l.getName() === name);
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
    getLayerByName(name) {
        return this._layers.find((l) => l.getName() === name);
    }
    /**
     * All currently attached layers in attach order.
     * @returns {MapLayer[]}
     */
    getLayers() {
        return [...this._layers];
    }
    /**
     * Dispose the click-popover if one is currently open.
     * @param {boolean} andRemove
     */
    disposePopover(andRemove = false) {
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
    refreshLayerSwitcher() {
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
    _mountLayerSwitcher() {
        if (!this._map) {
            return;
        }
        this._layerSwitcher = new ol_layerswitcher_1.default({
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
    _getBsPopover() {
        return window.bootstrap?.Popover;
    }
    /**
     * Wire the click/hover popover infrastructure. Looks up a `content`
     * property on the clicked feature and renders it as a Bootstrap 5 popover.
     * `content` may be a string or a function returning a string / DOM node.
     * @protected
     */
    _createPopover() {
        if (!this._map) {
            return;
        }
        this._popoverAnchor = jQuery('<div id="popup"></div>').appendTo(jQuery('body'));
        const overlay = new ol_1.Overlay({
            element: this._popoverAnchor[0],
            offset: [10, 0],
            positioning: 'bottom-left'
        });
        this._map.addOverlay(overlay);
        this._map.on('click', (evt) => {
            if (!this._map) {
                return;
            }
            const feature = this._map.forEachFeatureAtPixel(evt.pixel, (f) => f);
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
                content: () => {
                    const content = feature.get('content');
                    if (typeof content === 'string') {
                        return content;
                    }
                    else if (typeof content === 'function') {
                        const returnContent = content();
                        if (typeof returnContent === 'string') {
                            return returnContent;
                        }
                        else if (typeof returnContent === 'object') {
                            return jQuery(returnContent).html();
                        }
                    }
                    return 'None content found.';
                }
            });
            this._popover.show();
        });
        this._map.on('pointermove', (evt) => {
            if (!this._map) {
                return;
            }
            const pixel = this._map.getEventPixel(evt.originalEvent);
            const hit = this._map.hasFeatureAtPixel(pixel);
            const target = this._map.getTarget();
            if (target && typeof target !== 'string' && 'style' in target) {
                target.style.cursor = hit ? 'pointer' : '';
            }
        });
        this._map.on('movestart', () => {
            this.disposePopover();
        });
    }
}
exports.BaseMap = BaseMap;
