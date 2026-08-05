"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarkerLayer = void 0;
const Feature_1 = __importDefault(require("ol/Feature"));
const geom_1 = require("ol/geom");
const Vector_1 = __importDefault(require("ol/layer/Vector"));
const proj_1 = require("ol/proj");
const Vector_2 = __importDefault(require("ol/source/Vector"));
const style_1 = require("ol/style");
const MapLayer_js_1 = require("./MapLayer.js");
/**
 * MarkerLayer — a generic vector layer of point markers, one per data item.
 *
 * Builds on {@link MapLayer}. The item type and how to read its coordinate,
 * style and popover content are all supplied by the caller, so the layer stays
 * domain-free. Markers are held in a buffer and committed to the OL source on
 * {@link refresh} (rebuild-on-refresh, like the mwpa original).
 * @template T
 */
class MarkerLayer extends MapLayer_js_1.MapLayer {
    /**
     * default circle marker style (shared)
     * @protected
     * @member {Style|undefined}
     */
    static _defaultStyleCache;
    /**
     * OL vector layer
     * @protected
     * @member {VectorLayer<VectorSource>|undefined}
     */
    _layer;
    /**
     * OL vector source
     * @protected
     * @member {VectorSource|undefined}
     */
    _source;
    /**
     * buffered items
     * @protected
     * @member {T[]}
     */
    _items = [];
    /**
     * coordinate reader
     * @protected
     * @member {MarkerLayerCoordinateFn<T>}
     */
    _coordinate;
    /**
     * style resolver
     * @protected
     * @member {MarkerLayerStyleFn<T>|Style|undefined}
     */
    _style;
    /**
     * content resolver
     * @protected
     * @member {MarkerLayerContentFn<T>|undefined}
     */
    _content;
    /**
     * layer z-index
     * @protected
     * @member {number|undefined}
     */
    _zIndex;
    /**
     * Constructor
     * @param {MarkerLayerOptions<T>} options
     */
    constructor(options) {
        super(options);
        this._coordinate = options.coordinate;
        this._style = options.style;
        this._content = options.content;
        this._zIndex = options.zIndex;
        if (options.items !== undefined) {
            this._items = options.items;
        }
    }
    /**
     * The underlying OL vector layer (lazily created).
     * @returns {BaseLayer}
     */
    getOlLayer() {
        if (!this._layer) {
            this._source = new Vector_2.default({ wrapX: false });
            this._layer = new Vector_1.default({
                source: this._source
            });
            if (this._zIndex !== undefined) {
                this._layer.setZIndex(this._zIndex);
            }
            this.refresh();
        }
        return this._layer;
    }
    /**
     * Replace all markers and re-render.
     * @param {T[]} items
     */
    setItems(items) {
        this._items = items;
        this.refresh();
    }
    /**
     * Append a single marker and re-render.
     * @param {T} item
     */
    addMarker(item) {
        this._items.push(item);
        this.refresh();
    }
    /**
     * Remove all markers and re-render.
     */
    clearMarkers() {
        this._items = [];
        this.refresh();
    }
    /**
     * The live OL vector source, or undefined before the layer is built.
     * @returns {VectorSource|undefined}
     */
    getSource() {
        return this._source;
    }
    /**
     * Rebuild the OL source from the buffered items.
     */
    refresh() {
        if (!this._source) {
            return;
        }
        this._source.clear(true);
        if (this._items.length === 0) {
            return;
        }
        const features = this._items.map((item) => this._toFeature(item));
        this._source.addFeatures(features);
    }
    /**
     * Build an OL point feature (with style + content) for an item.
     * @param {T} item
     * @protected
     * @returns {Feature}
     */
    _toFeature(item) {
        const feature = new Feature_1.default({
            geometry: new geom_1.Point((0, proj_1.fromLonLat)(this._coordinate(item)))
        });
        feature.setStyle(this._resolveStyle(item));
        if (this._content !== undefined) {
            feature.set('content', this._content(item));
        }
        return feature;
    }
    /**
     * Resolve the style for an item (per-item fn, constant, or the default).
     * @param {T} item
     * @protected
     * @returns {Style|Style[]}
     */
    _resolveStyle(item) {
        if (this._style !== undefined) {
            if (typeof this._style === 'function') {
                return this._style(item);
            }
            return this._style;
        }
        return MarkerLayer._defaultStyle();
    }
    /**
     * The shared default circle marker style (no external image).
     * @protected
     * @returns {Style}
     */
    static _defaultStyle() {
        if (!MarkerLayer._defaultStyleCache) {
            MarkerLayer._defaultStyleCache = new style_1.Style({
                image: new style_1.Circle({
                    radius: 6,
                    fill: new style_1.Fill({ color: '#3388ff' }),
                    stroke: new style_1.Stroke({ color: '#ffffff', width: 2 })
                })
            });
        }
        return MarkerLayer._defaultStyleCache;
    }
}
exports.MarkerLayer = MarkerLayer;
