"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MapLayer = void 0;
/**
 * MapLayer
 *
 * Abstract pluggable map layer. Concrete subclasses build an OpenLayers
 * {@link BaseLayer} (Tile, Vector, Heatmap, …) in their constructor, return it
 * from {@link getOlLayer}, and expose domain methods that mutate the layer's
 * source. Name and title are supplied declaratively through the constructor
 * options so subclasses do not have to override them.
 */
class MapLayer {
    /**
     * owning base map
     * @protected
     * @member {BaseMap|undefined}
     */
    _base;
    /**
     * layer name
     * @protected
     * @member {string}
     */
    _name;
    /**
     * layer title
     * @protected
     * @member {string}
     */
    _title;
    /**
     * Constructor
     * @param {MapLayerOptions} options
     */
    constructor(options) {
        this._name = options.name;
        this._title = options.title;
    }
    /**
     * Return the stable name of the layer.
     * @returns {string}
     */
    getName() {
        return this._name;
    }
    /**
     * Return the human-readable title of the layer.
     * @returns {string}
     */
    getTitle() {
        return this._title;
    }
    /**
     * Attach to a BaseMap. Pushes the subclass's {@link getOlLayer} onto the map
     * and stamps the standard LayerSwitcher properties.
     * @param {BaseMap} base
     */
    attachTo(base) {
        this._base = base;
        const olMap = base.getOlMap();
        if (!olMap) {
            return;
        }
        const layer = this.getOlLayer();
        layer.set('name', this.getName());
        layer.set('title', this.getTitle());
        olMap.addLayer(layer);
    }
    /**
     * Detach from the owning BaseMap. Pulls {@link getOlLayer} back out of the
     * OL map.
     */
    detach() {
        if (!this._base) {
            return;
        }
        const olMap = this._base.getOlMap();
        if (olMap) {
            olMap.removeLayer(this.getOlLayer());
        }
        this._base = undefined;
    }
    /**
     * Return the BaseMap this layer is currently attached to, or undefined when
     * standalone.
     * @returns {BaseMap|undefined}
     */
    getBaseMap() {
        return this._base;
    }
}
exports.MapLayer = MapLayer;
